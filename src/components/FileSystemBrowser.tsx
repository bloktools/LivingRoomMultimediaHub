import React, { useState, useEffect, useRef } from 'react'
import '../styles/FileSystemBrowser.css'

interface FileItem {
  name: string
  path: string
  isDirectory: boolean
  thumbnail?: string
}

interface FileSystemBrowserProps {
  folderPath: string
}

const VIDEO_EXTENSIONS = ['.mp4', '.mkv', '.avi', '.mov', '.webm', '.flv', '.m4v', '.wmv', '.m2ts']

const FileSystemBrowser: React.FC<FileSystemBrowserProps> = ({ folderPath }) => {
  const [items, setItems] = useState<FileItem[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [currentPath, setCurrentPath] = useState(folderPath)
  const [loading, setLoading] = useState(true)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Function to generate video thumbnail
  const generateVideoThumbnail = (videoPath: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video')
      video.src = `file://${videoPath}`
      video.currentTime = 2 // Seek to 2 seconds
      video.muted = true

      const handleLoadedMetadata = () => {
        const canvas = document.createElement('canvas')
        canvas.width = 200
        canvas.height = 112
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.drawImage(video, 0, 0, 200, 112)
          resolve(canvas.toDataURL('image/jpeg', 0.8))
        }
        resolve('')
      }

      video.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true })
      video.addEventListener('error', () => reject(new Error('Failed to load video')), { once: true })

      setTimeout(() => reject(new Error('Timeout')), 5000)
    })
  }

  // Fetch files from folder
  useEffect(() => {
    const fetchFiles = async () => {
      setLoading(true)
      try {
        const files = await (window as any).electronAPI.readFile(currentPath)

        if (Array.isArray(files)) {
          const processedItems: FileItem[] = files
            .filter(
              (file: string) =>
                file.startsWith('.') === false &&
                (file.includes('.') === false || VIDEO_EXTENSIONS.some((ext) => file.toLowerCase().endsWith(ext)))
            )
            .map((file: string) => ({
              name: file,
              path: `${currentPath}/${file}`,
              isDirectory: file.includes('.') === false,
            }))

          // Generate thumbnails for videos
          for (const item of processedItems) {
            if (!item.isDirectory) {
              try {
                item.thumbnail = await generateVideoThumbnail(item.path)
              } catch (err) {
                console.error(`Failed to generate thumbnail for ${item.name}:`, err)
              }
            }
          }

          setItems(processedItems)
          setSelectedIndex(0)
        }
      } catch (err) {
        console.error('Failed to read directory:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchFiles()
  }, [currentPath])

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => Math.min(prev + 1, items.length - 1))
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => Math.max(prev - 1, 0))
      } else if (e.key === 'Enter') {
        const selected = items[selectedIndex]
        if (selected?.isDirectory) {
          setCurrentPath(selected.path)
        }
      } else if (e.key === 'Backspace') {
        const parentPath = currentPath.substring(0, currentPath.lastIndexOf('/'))
        if (parentPath) {
          setCurrentPath(parentPath)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [items, selectedIndex])

  // Scroll into view
  useEffect(() => {
    const selectedElement = scrollContainerRef.current?.querySelector('.fs-item.selected')
    if (selectedElement) {
      selectedElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }, [selectedIndex])

  if (loading) {
    return <div className="fs-loading">Loading...</div>
  }

  return (
    <div className="file-system-browser">
      <div className="fs-header">
        <div className="fs-path">{currentPath}</div>
        <div className="fs-controls">
          <span>← → Navigate</span>
          <span>↵ Open</span>
          <span>⌫ Back</span>
        </div>
      </div>

      <div className="fs-container">
        <div className="fs-grid" ref={scrollContainerRef}>
          {items.length > 0 ? (
            items.map((item, index) => (
              <div
                key={`${item.path}-${index}`}
                className={`fs-item ${index === selectedIndex ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedIndex(index)
                  if (item.isDirectory) {
                    setCurrentPath(item.path)
                  }
                }}
              >
                <div className="fs-item-thumbnail">
                  {item.isDirectory ? (
                    <img
                      src="/src/assets/svg/icons_276_Layer_19.svg"
                      alt="folder"
                      className="fs-folder-icon"
                    />
                  ) : item.thumbnail ? (
                    <img src={item.thumbnail} alt={item.name} className="fs-video-thumbnail" />
                  ) : (
                    <div className="fs-placeholder">
                      <span>🎬</span>
                    </div>
                  )}
                </div>
                <div className="fs-item-label">{item.name}</div>
              </div>
            ))
          ) : (
            <div className="fs-empty">No items found</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FileSystemBrowser

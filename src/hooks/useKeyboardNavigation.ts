import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'

interface UseKeyboardNavigationProps {
  itemCount: number
  direction?: 'vertical' | 'horizontal'
  onSelect?: (index: number) => void
}

export const useKeyboardNavigation = ({
  itemCount,
  direction = 'vertical',
  onSelect
}: UseKeyboardNavigationProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isVertical = direction === 'vertical'
      const isHorizontal = direction === 'horizontal'

      let handled = false

      if (isVertical && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault()
        handled = true
        
        if (e.key === 'ArrowDown') {
          setSelectedIndex((prev) => (prev + 1) % itemCount)
        } else {
          setSelectedIndex((prev) => (prev - 1 + itemCount) % itemCount)
        }
      } else if (isHorizontal && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        e.preventDefault()
        handled = true
        
        if (e.key === 'ArrowRight') {
          setSelectedIndex((prev) => (prev + 1) % itemCount)
        } else {
          setSelectedIndex((prev) => (prev - 1 + itemCount) % itemCount)
        }
      } else if (e.key === 'Enter' || e.key === "ArrowRight") {
        e.preventDefault()
        handled = true
        const button = itemRefs.current[selectedIndex]
        if (button) {
          button.click()
        }
      } else if (e.key === 'Tab') {
        navigate('/');
      }

      if (handled) {
        onSelect?.(selectedIndex)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, itemCount, direction, onSelect])

  useEffect(() => {
    // Focus the selected button
    const button = itemRefs.current[selectedIndex]
    if (button) {
      button.focus()
    }
  }, [selectedIndex])

  return {
    selectedIndex,
    itemRefs,
    setSelectedIndex
  }
}

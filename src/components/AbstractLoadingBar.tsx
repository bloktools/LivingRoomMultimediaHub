import React, {type ReactNode} from 'react'

interface AbstractLoadingBarProps {
  value?: number;
  indeterminate: boolean;
}

const AbstractLoadingBar = ({ value = 0, indeterminate }: AbstractLoadingBarProps) => {
    if (indeterminate) {
        return (
            <progress></progress>
        )
    } else {
        return (
            <progress value={value}></progress>
        )
    }   
}

export default AbstractLoadingBar
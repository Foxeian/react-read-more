'use client'

import * as React from 'react'
import { ReadMoreContentProps, ReadMoreAreaProps } from '../types'

const ReadMoreContent: React.FC<ReadMoreContentProps> = ({ children, textClassName, textStyle }) => {
  return (
    <p className={textClassName} style={{ display: 'inline', ...textStyle }}>
      {children}
    </p>
  )
}

const ReadMoreArea: React.FC<ReadMoreAreaProps> = ({
  children,
  className,
  style,
  expandLabel = 'Read more',
  collapseLabel = 'Read less',
  textClassName,
  textStyle,
  buttonClassName,
  buttonStyle,
  lettersLimit = 500,
}) => {
  const [expanded, setExpanded] = React.useState(false)

  const onShowMore = React.useCallback(() => setExpanded(true), [])
  const onShowLess = React.useCallback(() => setExpanded(false), [])

  const nodes = React.Children.toArray(children)
  const isText = nodes.every((node) => typeof node === 'string' || typeof node === 'number')
  const chars = isText ? Array.from(nodes.join('')) : []
  const isTruncated = chars.length > lettersLimit

  const textExpander = expanded || !isTruncated ? children : chars.slice(0, lettersLimit).join('') + '...'
  return (
    <div className={className} style={{ display: 'block', ...style }}>
      <ReadMoreContent textClassName={textClassName} textStyle={textStyle}>
        {textExpander}
      </ReadMoreContent>
      {isTruncated && (
        <button
          type="button"
          className={buttonClassName}
          style={{
            display: 'inline',
            color: 'unset',
            backgroundColor: 'unset',
            border: 'unset',
            textDecoration: 'underline',
            cursor: 'pointer',
            paddingLeft: '8px',
            paddingRight: '8px',
            ...buttonStyle,
          }}
          onClick={expanded ? onShowLess : onShowMore}
        >
          {expanded ? collapseLabel : expandLabel}
        </button>
      )}
    </div>
  )
}

export default ReadMoreArea

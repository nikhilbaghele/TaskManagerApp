import React, { useEffect, useRef } from 'react'

const Modal = ({ children, isOpen, onClose, title }) => {
    const modalRef = useRef(null)

    // Close on ESC key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') {
                onClose()
            }
        }
        if (isOpen) {
            document.addEventListener('keydown', handleEsc)
        }
        return () => {
            document.removeEventListener('keydown', handleEsc)
        }
    }, [isOpen, onClose])

    // Close on outside click
    const handleClickOutside = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            onClose()
        }
    }

    if (!isOpen) return null

    return (
        <div 
            className='fixed inset-0 z-50 flex justify-center items-center bg-black/40'
            onClick={handleClickOutside}
        >
            <div ref={modalRef} className='relative p-4 w-full max-w-2xl bg-white rounded-lg shadow-lg'>
                {/* Header */}
                <div className='flex items-center justify-between p-4 border-b border-gray-200 rounded-t'>
                    <h3 className='text-lg font-medium text-gray-900'>
                        {title}
                    </h3>
                    <button
                        type='button'
                        className='text-gray-500 hover:bg-gray-200 rounded-lg text-sm w-8 h-8 flex justify-center items-center cursor-pointer'
                        onClick={onClose}
                    >
                        <svg
                            className='w-3 h-3'
                            aria-hidden="true"
                            xmlns='http://www.w3.org/2000/svg'
                            fill='none'
                            viewBox='0 0 14 14'
                        >
                            <path 
                                stroke='currentColor'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth='2'
                                d='M1 1l6 6m0 0l6 6M7 7l6-6M7 7L1 13'
                            />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className='p-4 space-y-4'>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Modal

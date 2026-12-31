import { useState, useEffect } from 'react'
import Pagination from 'react-bootstrap/Pagination'

import './Pagination.scss'

function CustomPagination({ currentPage, setCurrentPage, numOfPages, cropsStart, cropsEnd, totalCrops }) {

    if (totalCrops === 0) {
        return
    }

    return (
        <>
            <div className="pagination-component">
                <Pagination>
                    <Pagination.Prev
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    />
                    {Array.from({ length: numOfPages }, (_, index) => (
                        <Pagination.Item
                            key={index} 
                            active={index === currentPage - 1}
                            onClick={() => setCurrentPage(index + 1)}
                        >
                            {index + 1}
                        </Pagination.Item>
                    ))}
                    <Pagination.Next
                        disabled={currentPage === numOfPages}
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, numOfPages))} />
                </Pagination>
            </div>
            
            <p className="result-cnt">Showing {cropsStart}-{cropsEnd} of {totalCrops} crops</p>
        </>

    )
}

export default CustomPagination
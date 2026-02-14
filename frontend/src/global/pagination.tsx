import { useEffect, useState, useCallback } from 'react';
import { Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

interface PaginationProps {
  currentPage: number;
  totalRecords: number;
  pageLimit: number;
  handlePageLimit: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  handlePreviousPage: (currentPage: number) => void;
  handleNextPage: (currentPage: number) => void;
  handleCurrentPage: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalRecords,
  pageLimit,
  handlePageLimit,
  handlePreviousPage,
  handleNextPage,
  handleCurrentPage,
}) => {
  const [pages, setPages] = useState<(number | string)[]>([]);

  const pagination = (current: number, totalPages: number): (number | string)[] => {
    const delta = 1;
    const left = current - delta;
    const right = current + delta + 1;
    const range: number[] = [];
    const rangeWithDots: (number | string)[] = [];
    let last: number | undefined;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= left && i < right)) {
        range.push(i);
      }
    }

    for (const i of range) {
      if (last !== undefined) {
        if (i - last === 2) {
          rangeWithDots.push(last + 1);
        } else if (i - last !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      last = i;
    }

    return rangeWithDots;
  };

  const calculatePages = useCallback(() => {
    const totalPages = Math.ceil(totalRecords / pageLimit);
    const pageData = pagination(currentPage, totalPages);
    setPages(pageData);
  }, [totalRecords, pageLimit, currentPage]);

  useEffect(() => {
    calculatePages();
  }, [calculatePages]);

  return (
    <div className="row d-flex flex-wrap justify-content-between my-5 mx-0 p-0 align-items-center">
      <div className="col-auto p-0">
        <Form.Select size="lg" value={pageLimit} onChange={handlePageLimit}>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={30}>30</option>
        </Form.Select>
      </div>
      <div
        className="d-flex align-items-center justify-content-end col p-0"
        style={{ zIndex: '0' }}
      >
        <ul className="pagination">
          <li className={clsx('page-item previous', pages[0] === currentPage ? 'disabled' : '')}>
            <Link to="#" className="page-link" onClick={() => handlePreviousPage(currentPage)}>
              <i className="previous"></i>
            </Link>
          </li>
          {pages.map((val, index) => (
            <li
              key={`${val}-${index}`}
              className={clsx(
                'page-item',
                val === currentPage ? 'active' : '',
                val === '...' ? 'disabled' : '',
              )}
            >
              <Link
                to="#"
                className={clsx('page-link')}
                onClick={() => {
                  if (typeof val === 'number') {
                    handleCurrentPage(val);
                  }
                }}
              >
                {val}
              </Link>
            </li>
          ))}
          <li
            className={clsx(
              'page-item next',
              pages[pages.length - 1] === currentPage ? 'disabled' : '',
            )}
          >
            <Link to="#" className="page-link" onClick={() => handleNextPage(currentPage)}>
              <i className="next"></i>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Pagination;

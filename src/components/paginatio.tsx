import React from 'react';

type PaginationProps = {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
};

export default function Pagination({ page, totalPages, onPrev, onNext }: PaginationProps) {
  return (
    <div className="pagination-wrapper">
      <button disabled={page === 1} onClick={onPrev}>Anterior</button>
      <span> Página {page} de {totalPages} </span>
      <button disabled={page === totalPages} onClick={onNext}>Siguiente</button>
    </div>
  );
}

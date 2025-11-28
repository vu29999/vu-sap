"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { generatePagination } from "@/lib/utils";

interface PaginationProps {
  totalItems: number;
  pageSize: number;
  currentPage: number;
  baseUrl: string;
  queryKey?: string;
  onChange?: (page: number) => void;
}

export function Pagination({
  totalItems,
  pageSize,
  currentPage,
  baseUrl,
  queryKey = "page",
  onChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / pageSize);
  const searchParams = useSearchParams();

  // Get all current search params
  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set(queryKey, pageNumber.toString());
    return `${baseUrl}?${params.toString()}`;
  };

  const pages = generatePagination(currentPage, totalPages);

  return (
    <div className="flex items-center justify-center space-x-6 py-4">
      <PaginationArrow
        direction="left"
        href={createPageURL(currentPage - 1)}
        isDisabled={currentPage <= 1}
        onClick={
          onChange && currentPage > 1
            ? () => onChange(currentPage - 1)
            : undefined
        }
      />

      <div className="flex gap-2">
        {pages.map((page, index) => {
          return (
            <PaginationNumber
              key={index}
              href={createPageURL(page)}
              page={page}
              isActive={currentPage === page}
              onClick={
                onChange
                  ? () => typeof page === "number" && onChange(page)
                  : undefined
              }
            />
          );
        })}
      </div>

      <PaginationArrow
        direction="right"
        href={createPageURL(currentPage + 1)}
        isDisabled={currentPage >= totalPages}
        onClick={
          onChange && currentPage < totalPages
            ? () => onChange(currentPage + 1)
            : undefined
        }
      />
    </div>
  );
}

function PaginationNumber({
  page,
  href,
  isActive,
  onClick,
}: {
  page: number | string;
  href: string;
  isActive: boolean;
  onClick?: () => void;
}) {
  const className = isActive
    ? "flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground"
    : "flex h-9 w-9 items-center justify-center rounded-md text-foreground hover:bg-muted";

  if (page === "...") {
    return (
      <div className="flex h-9 w-9 items-center justify-center">
        <MoreHorizontalIcon className="h-4 w-4" />
      </div>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {page}
      </button>
    );
  }

  return (
    <Link href={href} className={className}>
      {page}
    </Link>
  );
}

function PaginationArrow({
  href,
  direction,
  isDisabled,
  onClick,
}: {
  href: string;
  direction: "left" | "right";
  isDisabled: boolean;
  onClick?: () => void;
}) {
  const className = isDisabled
    ? "flex h-9 w-9 items-center justify-center rounded-md opacity-50 cursor-not-allowed"
    : "flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted";

  const icon =
    direction === "left" ? (
      <ChevronLeftIcon className="h-4 w-4" />
    ) : (
      <ChevronRightIcon className="h-4 w-4" />
    );

  if (isDisabled) {
    return <div className={className}>{icon}</div>;
  }

  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick}>
        {icon}
      </button>
    );
  }

  return (
    <Link className={className} href={href}>
      {icon}
    </Link>
  );
}

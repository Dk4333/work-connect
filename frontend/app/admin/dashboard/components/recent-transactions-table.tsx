'use client';

import React, { useMemo, useState } from 'react';
import { ApiTransaction } from '@/lib/api-client';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from '@tanstack/react-table';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface RecentTransactionsTableProps {
  data: ApiTransaction[];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  };
  return date.toLocaleString('en-US', options);
}

export default function RecentTransactionsTable({
  data,
}: RecentTransactionsTableProps) {
  // Local filter/sort/pagination state
  const [globalFilter, setGlobalFilter] = useState('');

  const [sorting, setSorting] = useState<SortingState>([]);

  // Apply filters client-side before feeding to the table
  const filteredData = useMemo(() => {
    return data.filter((tx) => {
      // global filter
      if (globalFilter) {
        const q = globalFilter.toLowerCase();
        const combined =
          `${tx.userFullName} ${tx.description} ${tx.type} ${tx.amount}`.toLowerCase();
        if (!combined.includes(q)) return false;
      }

      return true;
    });
  }, [data, globalFilter]);

  const columns = useMemo<ColumnDef<ApiTransaction>[]>(
    () => [
      {
        accessorKey: 'userFullName',
        header: 'User',
        cell: (info) => (
          <div className="text-sm font-medium">{info.getValue()}</div>
        ),
      },
      {
        accessorKey: 'description',
        header: 'Description',
        cell: (info) => <div className="text-sm">{info.getValue()}</div>,
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        cell: (info) => {
          const row = info.row.original;
          const isCredit = row.type === 'CREDIT_ALLOCATION';
          const prefix = isCredit ? '+' : '-';
          const colorClass = isCredit ? 'text-green-600' : 'text-red-600';
          return (
            <div className={`text-sm font-semibold ${colorClass}`}>
              {prefix}₹{Number(info.getValue()).toLocaleString()}
            </div>
          );
        },
        sortingFn: 'alphanumeric',
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: (info) => (
          <div className="text-sm text-muted-foreground">
            {formatDate(info.getValue() as string)}
          </div>
        ),
        sortingFn: (rowA, rowB, columnId) => {
          const dateA = new Date(rowA.getValue(columnId) as string).getTime();
          const dateB = new Date(rowB.getValue(columnId) as string).getTime();
          return dateA - dateB;
        },
      },
      {
        accessorKey: 'type',
        header: () => (
          <div className="flex items-center gap-2">
            <span>Type</span>
          </div>
        ),
        cell: (info) => {
          const t = info.getValue() as string;
          if (t === 'CREDIT_ALLOCATION') {
            return (
              <Badge className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400">
                Credit
              </Badge>
            );
          } else if (t === 'BOOKING_REDEMPTION') {
            return (
              <Badge className="bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400">
                Booking
              </Badge>
            );
          }
          return <Badge>{t}</Badge>;
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      sorting,
    },
    initialState: {
      pagination: {
        pageSize: 10,
        pageIndex: 0,
      },
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
  });

  function resetFilters() {
    setGlobalFilter('');
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Recent Transactions
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              Allocations and redemptions — sortable and filterable
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Input
              placeholder="Search"
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="w-64"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              title="Reset filters"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-muted/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="px-6 py-4">
                    {header.isPlaceholder ? null : (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="-ml-3 h-8 data-[state=open]:bg-accent"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell className="px-6 py-12 text-center" colSpan={5}>
                  <p className="text-sm text-muted-foreground">
                    No transactions match the filters
                  </p>
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="px-6 py-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">
            Page {table.getState().pagination.pageIndex + 1} of{' '}
            {table.getPageCount() || 1}
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-muted-foreground">
              Rows per page:
            </label>
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
              className="h-8 w-16 rounded-md border border-input bg-transparent px-2 py-1 text-sm shadow-sm"
            >
              {[5, 10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

import { clsx } from 'clsx';

export interface TableProps {
  children: React.ReactNode;
  className?: string;
}

export const Table = ({ children, className }: TableProps) => {
  return (
    <div className="w-full overflow-auto">
      <table className={clsx('w-full text-sm', className)}>
        {children}
      </table>
    </div>
  );
};

export interface TableHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const TableHeader = ({ children, className }: TableHeaderProps) => {
  return (
    <thead className={clsx('border-b border-border-primary', className)}>
      {children}
    </thead>
  );
};

export interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const TableBody = ({ children, className }: TableBodyProps) => {
  return (
    <tbody className={className}>
      {children}
    </tbody>
  );
};

export interface TableRowProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const TableRow = ({ children, className, onClick }: TableRowProps) => {
  return (
    <tr
      onClick={onClick}
      className={clsx(
        'border-b border-border-primary last:border-0',
        onClick && 'cursor-pointer hover:bg-surface-secondary transition-colors',
        className
      )}
    >
      {children}
    </tr>
  );
};

export interface TableHeadProps {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export const TableHead = ({ children, className, align = 'left' }: TableHeadProps) => {
  const alignments = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <th
      className={clsx(
        'px-4 py-3 text-xs font-medium text-text-tertiary uppercase tracking-wider',
        alignments[align],
        className
      )}
    >
      {children}
    </th>
  );
};

export interface TableCellProps {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export const TableCell = ({ children, className, align = 'left' }: TableCellProps) => {
  const alignments = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <td
      className={clsx(
        'px-4 py-3 text-text-secondary',
        alignments[align],
        className
      )}
    >
      {children}
    </td>
  );
};

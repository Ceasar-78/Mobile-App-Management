import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Search, ArrowUpDown, Trash2 } from 'lucide-react';
import { Transaction } from '../types';
import { TAX_RATE } from '../data/staticData';
import { toast } from 'sonner@2.0.3';

interface TransactionListProps {
  transactions: Transaction[];
  onTransactionDelete: (transactionId: string) => void;
}

type SortField = 'id' | 'mobileBoothName' | 'service' | 'transactionAmount' | 'date';
type SortDirection = 'asc' | 'desc';

export function TransactionList({ transactions, onTransactionDelete }: TransactionListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const filteredAndSortedTransactions = useMemo(() => {
    let filtered = transactions.filter(transaction =>
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.mobileBoothName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.service.toLowerCase().includes(searchTerm.toLowerCase())
    );

    filtered.sort((a, b) => {
      let aValue: any = a[sortField];
      let bValue: any = b[sortField];

      if (sortField === 'transactionAmount') {
        aValue = parseFloat(aValue);
        bValue = parseFloat(bValue);
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [transactions, searchTerm, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleDeleteTransaction = (transactionId: string) => {
    onTransactionDelete(transactionId);
    toast.success('Transaction deleted successfully');
  };

  const calculateTaxAmount = (amount: number) => amount * TAX_RATE;
  const calculateAmountAfterTax = (amount: number) => amount * (1 - TAX_RATE);
  const calculateTaxPercentage = (amount: number) => (calculateTaxAmount(amount) / amount) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction List ({filteredAndSortedTransactions.length} transactions)</CardTitle>
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('id')}
                    className="h-auto p-0 font-medium"
                  >
                    Transaction ID
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('mobileBoothName')}
                    className="h-auto p-0 font-medium"
                  >
                    Mobile Booth
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Location</TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('service')}
                    className="h-auto p-0 font-medium"
                  >
                    Service
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Revenue/Kwacha</TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('transactionAmount')}
                    className="h-auto p-0 font-medium"
                  >
                    Amount (ZMW)
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>After Tax</TableHead>
                <TableHead>Tax Obligations</TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('date')}
                    className="h-auto p-0 font-medium"
                  >
                    Date
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedTransactions.map((transaction) => {
                const taxAmount = calculateTaxAmount(transaction.transactionAmount);
                const afterTaxAmount = calculateAmountAfterTax(transaction.transactionAmount);
                const taxPercentage = calculateTaxPercentage(transaction.transactionAmount);
                
                return (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-mono text-sm">
                      {transaction.id}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {transaction.mobileBoothName}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {transaction.location}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {transaction.service}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {transaction.revenuePerKwacha.toFixed(3)}
                    </TableCell>
                    <TableCell className="font-medium">
                      ZMW {transaction.transactionAmount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-green-600 font-medium">
                      ZMW {afterTaxAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="text-sm text-red-600 font-medium">
                          ZMW {taxAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </div>
                        <Progress 
                          value={taxPercentage} 
                          className="h-2 w-16"
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {transaction.date}
                    </TableCell>
                    <TableCell>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Transaction</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete transaction {transaction.id}? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteTransaction(transaction.id)}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
        
        {filteredAndSortedTransactions.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No transactions found matching your search criteria.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
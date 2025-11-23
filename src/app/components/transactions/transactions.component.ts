// transactions.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transactions.component.html',
})
export class TransactionsComponent implements OnInit {
  transactions = [
    { id: 1, type: 'Rent', amount: 350000, date: '2025-11-01' },
    { id: 2, type: 'Sale', amount: 1500000, date: '2025-11-02' },
  ];

  ngOnInit() {}
}

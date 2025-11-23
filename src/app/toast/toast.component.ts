import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, ToastMessage } from '../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss']
})
export class ToastComponent implements OnInit {
  message?: ToastMessage;
  visible = false;

  constructor(private toastService: ToastService) {}

  ngOnInit(): void {
    // Subscribe to toast messages
    this.toastService.toastState.subscribe(msg => {
      if (!msg) return;

      this.message = msg;
      this.visible = true;

      // Hide automatically after duration
      setTimeout(() => this.close(), msg.duration || 3000);
    });
  }

  // Close toast manually
  close() {
    this.visible = false;
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../services/contact';
import { Contact } from '../../models/contact.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  contacts: Contact[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.loading = true;
    this.contactService.getContacts().subscribe({
      next: (data) => {
        this.contacts = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load contact information';
        this.loading = false;
        console.error('Error loading contacts:', err);
      }
    });
  }

  getContactLink(contact: Contact): string {
    switch (contact.type.toLowerCase()) {
      case 'email':
        return `mailto:${contact.value}`;
      case 'phone':
        return `tel:${contact.value}`;
      case 'linkedin':
      case 'github':
      case 'twitter':
        return contact.value.startsWith('http') ? contact.value : `https://${contact.value}`;
      default:
        return contact.value;
    }
  }
}

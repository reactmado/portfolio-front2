import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolsService } from '../../services/tools';
import { Tool } from '../../models/tool.model';

@Component({
  selector: 'app-tools',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tools.component.html',
  styleUrls: ['./tools.component.css']
})
export class ToolsComponent implements OnInit {
  tools: Tool[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private toolsService: ToolsService) {}

  ngOnInit(): void {
    this.loadTools();
  }

  loadTools(): void {
    this.loading = true;
    this.toolsService.getTools().subscribe({
      next: (data) => {
        this.tools = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load tools';
        this.loading = false;
        console.error('Error loading tools:', err);
      }
    });
  }
}

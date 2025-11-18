import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tool } from '../models/tool.model';

@Injectable({
  providedIn: 'root'
})
export class ToolsService {
  private apiUrl = 'http://localhost:3000/api/tools';

  constructor(private http: HttpClient) { }

  getTools(): Observable<Tool[]> {
    return this.http.get<Tool[]>(this.apiUrl);
  }

  getTool(id: number): Observable<Tool> {
    return this.http.get<Tool>(`${this.apiUrl}/${id}`);
  }

  createTool(tool: Tool): Observable<Tool> {
    return this.http.post<Tool>(this.apiUrl, tool);
  }

  updateTool(id: number, tool: Tool): Observable<Tool> {
    return this.http.put<Tool>(`${this.apiUrl}/${id}`, tool);
  }

  deleteTool(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
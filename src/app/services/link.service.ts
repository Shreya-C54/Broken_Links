import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Link, LinkCreateDto } from '../models/link.model';

@Injectable({
  providedIn: 'root'
})
export class LinkService {
  private baseUrl = 'http://localhost:5009/api/links';

  constructor(private http: HttpClient) {}

  getAllLinks(): Observable<Link[]> {
    return this.http.get<Link[]>(this.baseUrl);
  }

  addLink(dto: LinkCreateDto): Observable<Link> {
    return this.http.post<Link>(this.baseUrl, dto);
  }
}

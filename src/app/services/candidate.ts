import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CandidateService {

  private apiUrl = 'https://localhost:7026/api/candidate'; 

  constructor(private http: HttpClient) { }

  /**
   * 1. שליפת כל המועמדים מהשרת
   * @param name - אופציונלי: סינון לפי שם
   * @param tech - אופציונלי: סינון לפי טכנולוגיה
   */
  getCandidates(name?: string, tech?: string): Observable<any[]> {
    let params: any = {};
    if (name) params.name = name;
    if (tech) params.tech = tech;
    
    return this.http.get<any[]>(this.apiUrl, { params });
  }

  /**
   * 2. יצירת מועמד חדש בבסיס הנתונים
   */
  createCandidate(candidate: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, candidate);
  }

  /**
   * 3. הגשת משימה (המסך הציבורי של המועמד)
   * שים לב ששולחים את ה-URL של ה-GitHub כמחרוזת (String)
   */
  submitAssignment(id: number, githubUrl: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/submit/${id}`, JSON.stringify(githubUrl), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  /**
   * 4. עדכון ציוני המשימה ע"י הבודק (HR/Tech)
   */
  gradeAssignment(id: number, gradeData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/grade/${id}`, gradeData);
  }

  /**
   * 5. שליפת נתוני הדשבורד (מועמדים מומלצים וסטטיסטיקות)
   */
  getDashboard(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/dashboard`);
  }
}
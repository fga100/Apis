import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Cliente } from '../models/cliente';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private baseUrl = 'http://localhost:3000/clientes';

  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}

  showMessage(msg: string, isError: boolean = false) {
    this.snackBar.open(msg, 'X', {
      duration: 3000,
      panelClass: isError ? ['snack-error'] : ['snack-success'],
    });
  }

  private handleError(err: HttpErrorResponse) {
    if (err.status === 0) {
      this.showMessage('Falha de conexão com o servidor', true);
    } else if (err.status === 400) {
      this.showMessage(err.error?.error || 'Erro de validação', true);
    } else if (err.status === 404) {
      this.showMessage('Recurso não encontrado (404)', true);
    } else if (err.status === 500) {
      this.showMessage('Erro interno do servidor (500)', true);
    } else {
      this.showMessage('Erro inesperado', true);
    }
    return throwError(() => err);
  }

  getClientes() {
    // Aluno - Implementar a chamada HTTP GET para obter a lista de clientes
    return this.http.get<Cliente[]>(this.baseUrl).pipe(tap(() => this.showMessage('Lista de clientes carregada com sucesso')),
            catchError((err) => this.handleError(err)))
  }

  //filtra o cliente por id
  getCliente(id: number): Observable<Cliente[]> {
      return this.http.get<Cliente[]>(`${this.baseUrl}?id=${id}`).pipe(
        tap(() => this.showMessage('Cliente carregado com sucesso')),
        catchError((err) => this.handleError(err))
      );
  }

  //casdastra o cliente
  cadastrarCliente(cliente: Partial<Cliente>): Observable<Cliente> {
      return this.http.post<Cliente>(this.baseUrl, cliente).pipe(
        tap(() => this.showMessage('Cliente cadastrado com sucesso')),
        catchError((err) => this.handleError(err))
      );
  }

  //atualiza o cliete
  atualizarCliente(id: number, cliente: Partial<Cliente>): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.baseUrl}/${id}`, cliente).pipe(
      tap(() => this.showMessage('Cliente atualizado com sucesso')),
      catchError((err) => this.handleError(err))
    );
  }

  excluirCliente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => this.showMessage('Cliente excluído com sucesso')),
      catchError((err) => this.handleError(err))
    );
  }
}

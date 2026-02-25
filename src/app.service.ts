import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getSuma(): number {
    throw new Error('Method not implemented.');
  }
  gethola(): string {
    return "Oi!! Zoy Temmie!!";
  }
  getHello(): string {
    return 'Hello World!';
  }

  getTime(): object {
    const now = new Date();
    
    // Formato militar (24 horas)
    const military = now.toLocaleTimeString('es-CO', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    // Formato internacional (12 horas)
    const international = now.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    // Información adicional
    const iso = now.toISOString();
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    return {
      military,
      international,
      iso,
      timezone
    };
  }
  getsuma(a: number, b: number): number {
    return a + b;
  }
}

import { Injectable } from '@angular/core';
import { Residents } from '../interfaces/residents';
import residentsData from '../../assets/residents.json';

@Injectable({
  providedIn: 'root'
})

/**
  Сервис получает список лиц.
  Из списка получает дату рождения.
  Вычисляет кол-во дней от даты рождения до текущего момента.
  Возвращает новый список с количеством прошедших дней и полных лет.

 */
export class CalcService {

  residents: Residents[] = residentsData;

  person: Residents[] = [];

  constructor() {
    // Входят данные с днюхой из сервиса конектора

  }


  installDay(): Residents[] {
    const theMoment = Date.now();
    const today = new Date(theMoment);
    const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

    this.person = this.residents
      .map((item) => {
        const [year, month, day] = item.dateOfBirth.split('-').map(Number);
        const birthDate = Date.UTC(year, month - 1, day);

        // Количество полных прожитых лет
        let years = today.getFullYear() - year;
        const monthNow = today.getMonth() + 1;
        if (monthNow < month || (monthNow === month && today.getDate() < day)) {
          years--;
        }

        return {
          ...item,
          day: Math.floor((todayUtc - birthDate) / 86400000),
          years
        };
      })
      .sort((a, b) => (b.day ?? 0) - (a.day ?? 0));

    return this.person;
  }

  stars(){


  }



}

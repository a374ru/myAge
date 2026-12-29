import { Component } from '@angular/core';
import { CalcService } from '../services/calc.service';

@Component({
  selector: 'app-edge',
  templateUrl: './edge.component.html',
  styleUrls: ['./edge.component.scss']
})
export class EdgeComponent  {
constructor(public _residentCalc: CalcService){}

residents = this._residentCalc.installDay()

  resultAge?: string
  otvet = ''
  maxDate = this.toDateInputValue(new Date())
  messages = [
    "Результат в днях: ",
    "Невозможно прожить дальше текущего дня",
    "green",
    "red"
  ];
  classColor = ''

  calkEdge(dateEntered: string) {
    if (!dateEntered) {
      this.otvet = ''
      this.resultAge = undefined
      this.classColor = ''
      return
    }

    const enteredDate = this.parseDate(dateEntered)
    if (!enteredDate) {
      this.otvet = 'Введите корректную дату'
      this.resultAge = undefined
      this.classColor = 'red'
      return
    }

    const today = new Date()
    const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
    const result = Math.floor((todayUtc - enteredDate) / 86400000)

    if (result >= 0) {
      this.resultAge = String(result)
      this.otvet = this.messages[0]
      this.classColor = this.messages[2]
    } else {
      this.otvet = this.messages[1]
      this.classColor = 'red'
      this.resultAge = undefined
    }
  }

  private parseDate(value: string): number | undefined {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
    if (!match) {
      return undefined
    }

    const year = Number(match[1])
    const month = Number(match[2])
    const day = Number(match[3])
    const timestamp = Date.UTC(year, month - 1, day)
    const date = new Date(timestamp)

    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      return undefined
    }

    return timestamp
  }

  private toDateInputValue(date: Date): string {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }
}

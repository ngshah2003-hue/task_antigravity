import moment from 'moment';
// import * as xlsx from "xlsx";
const Method = {
  convertDateToDDMMYYYY: (date: string) => moment(date).local().format('DD/MM/YYYY '),
  convertDateToDDMMYYYYHHMM: (date: string) => moment(date).local().format('DD/MM/YYYY hh:mm '),
  convertDateToDDMMYYYYHHMMAMPM: (date: string) =>
    moment(date).local().format('DD/MM/YYYY hh:mm A'),
  convertDateToDDMMYYYYHHMMA: (date: string) =>
    moment(date).local().format('DD/MM/YYYY[,] hh:mm a'),
  convertDateToDDMMYYYYHOURS: (date: string) =>
    moment(date).local().format('DD/MM/YYYY [,] HH:mm '),
  checkisSameOrAfter: (date1: string, date2: string) => moment(date2).isSameOrAfter(date1),
  dayDifference: (date1: string, date2: string) => moment(date2).diff(date1, 'days'),
  getNameCharacter: (name: string) => {
    if (!name || name.length === 0) return '';
    name = name.toUpperCase();
    const [firstName, lastName] = name.split(' ');
    let chars = '';
    if (firstName) chars += firstName[0];
    if (lastName) chars += lastName[0];
    return chars;
  },
  // convertFileToJSON: async (file: File): Promise<[]> => {
  //     return new Promise((resolve, reject) => {
  //         const reader = new FileReader();

  //         reader.onload = (event) => {
  //             try {
  //                 const data = event.target?.result;
  //                 const workbook = xlsx.read(data, {type: "binary"});
  //                 const sheetName = workbook.SheetNames[0];
  //                 const worksheet = workbook.Sheets[sheetName];
  //                 const jsonData = xlsx.utils.sheet_to_json(worksheet) as [];
  //                 resolve(jsonData);
  //             } catch (error) {
  //                 reject(new Error("Failed to parse file: " + error));
  //             }
  //         };

  //         reader.onerror = () => {
  //             reject(new Error("Failed to read file"));
  //         };
  //         reader.readAsBinaryString(file);
  //     });
  // },
  generateRandomFileName: (filename: any) => {
    const ext = filename.split('.').pop();
    const random = Math.floor(Math.random() * 9000000000000000);
    const timestamp = new Date().getTime().toString();
    return `${timestamp}_${random}.${ext}`;
  },
  convertDateToFormat: (date: any, format: string) => moment(date).local().format(format),
  getCurrentMonthStartDate: () => new Date(moment().startOf('month').format('YYYY-MM-DD')),
  getCurrentMonthEndDate: () => new Date(moment().endOf('month').format('YYYY-MM-DD')),
  getMonth: (date: string, format: any) => moment(moment(date).month().toString()).format(format),
  convertToMillions: (number: any) => {
    if (isNaN(number)) {
      return '';
    }
    if (number < 1000000) {
      return number.toString();
    }
    const millions = (number / 1000000).toFixed(2);
    return `${millions}M`;
  },
  getMonthDigits: (date: string) => moment(date).local().format('MM'),
  getYear: (date: string) => moment(date).local().format('YYYY'),
  convertDateToDDMMYYYYHHMMAMPMWithSeperator: (date: string, seperator?: string) => {
    if (!seperator) return moment(date).local().format('DD/MM/YYYY hh:mm A');
    else {
      const format = `DD/MM/YYYY [${seperator}]  hh:mm A`;
      return moment(date).local().format(format);
    }
  },
};

export const isEmptyField = (name: string, lastName: string) =>
  name || lastName ? `${name || ''} ${lastName || ''}` : '-';

export default Method;

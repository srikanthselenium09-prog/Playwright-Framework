import * as EXCEL from 'xlsx';
import * as fs from 'fs';

interface TestRecord {
    Name : string,
    Employee_Name : string,
    Password : string,
    Confirm_Password : string
}

export function readExcelFile(filepath:string){
    const file = fs.readFileSync(filepath);
    const workbook = EXCEL.read(file,{ type: "buffer" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]!]!;
    const rawData : any[] = EXCEL.utils.sheet_to_json(sheet,{header:1});
    const records : TestRecord[] = rawData.slice(1).map((column: any) =>({
        Name : column[0],
        Employee_Name : column[1],
        Password : column[2],
        Confirm_Password : column[3]

    }))
    return records;
    
}
//import dependency
const {test}= require('@playwright/test');
const ExcelJs= require('exceljs');


async function writeExcelTest(searchText,replaceText, filePath)
{
//creating obj of class
    const workbook= new ExcelJs.Workbook();

    await workbook.xlsx.readFile(filePath);
//first we see the sheet of workbook
    const worksheet = workbook.getWorksheet('Sheet1')
//print all cells
    const output=await readExcel(worksheet, searchText);


    const cell=worksheet.getCell(output.row,output.column);
//replaces value at cell(3,2) i.e Apple with Iphone
    cell.value=replaceText;
    await workbook.xlsx.writeFile(filePath);

}

async function readExcel(worksheet,searchText)
{
    let output= { row:-1,
                 column:-1
                };

    worksheet.eachRow((row, rowNumber) => //traces the row
{
    row.eachCell((cell, colNumber) => //traces the column
    {
        if(cell.value === searchText)
        {
            output.row= rowNumber;
            output.column=colNumber;
        }
    })
})
return output;
}


test("Upload Download excel validation", async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
   //file path
    const filePath="C:/Users/chint/Downloads/download.xlsx";
    //wait till download is fully complete
    const downloadPromise= page.waitForEvent('download');
    await page.getByRole("button",{name: 'Download'}).click();

    const download = await downloadPromise;
    //save downloaded file
    await download.saveAs(filePath);

    await writeExcelTest("Banana","Republic",filePath);
    await page.locator("#fileinput").click();
    //to upload modified file from file explorer
    // the setInputFiles() only works if the element has type="file"
    await page.locator("#fileinput").setInputFiles(filePath);

}
);
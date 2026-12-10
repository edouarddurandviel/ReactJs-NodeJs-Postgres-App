import { Address, CreateCompany } from "@src/_interfaces/company";
import * as companyActions from "@src/services/company/actions";
import path from "node:path";
import { open } from "fs/promises";
import { saveImageResizedFile } from "./images";
import { putObject, removeObject } from "@src/services/minio";
import { Company } from "@src/models/company";
// import eventEmitter from "@libs/eventEmitter";
// import emitter from "@services/company/emitters/company";

class CompanyController {
  constructor() {}

  public async getOneCompany(companyId: number) {
    const result = await companyActions.getOneCompany(companyId);

    return result;
  }

  public async getCompanies() {
    const companies = await companyActions.getAllCompanies();

    // emitter.task("task", {
    //   instruction: "Do something",
    //   from: "Edouard",
    //   data: Date.now()
    // });

    // emitter.mail("mail", {
    //   userId: 6
    // });

    return companies;
  }

  public async createOneCompany(company: Company, file?: Express.Multer.File) {
    if (file) {
      const createdFile = await saveImageResizedFile(file, 300, 200);
      company.imgpath = createdFile.outputFileName;

      await putObject("companies", file.filename, file.path, file.size);
      await putObject(
        "companies",
        company.imgpath,
        `${file.destination}/${createdFile.outputFileName}`,
        createdFile.info.size
      );
    }

    await companyActions.findOrcreateOneCompany(company);
  }

  public async createOneCompanyAddress(companyId: number, address: Address) {
    await companyActions.createOneCompanyAddress(companyId, address);
  }

  public async updateOneCompany(
    companyId: number,
    data: CreateCompany,
    file?: Express.Multer.File
  ) {
    if (file) {
      const company = await companyActions.getOneCompany(companyId);
      const createdFile = await saveImageResizedFile(file, 300, 200);
      data.imgpath = `300x200/${createdFile.outputFileName}`;

      await putObject("companies", file.filename, file.path, file.size);
      await putObject(
        "companies",
        data.imgpath,
        `${file.destination}/${createdFile.outputFileName}`,
        createdFile.info.size
      );

      await removeObject("companies", company.imgpath.slice(16));
      await removeObject("companies", company.imgpath);
    }

    await companyActions.updateOneCompany(companyId, data);
  }

  public async replaceOneCompany(companyId: number, data: CreateCompany, file: any) {
    if (file) {
      const createdFile = await saveImageResizedFile(file, 300, 200);
      data.imgpath = createdFile.outputFileName;
    }
    await companyActions.replaceOneCompany(companyId, data);
  }

  public async deleteOneCompany(companyId: string) {
    const company = await companyActions.getOneCompany(Number(companyId));

    await removeObject("companies", company.imgpath.slice(16));
    await removeObject("companies", company.imgpath);

    await company.destroy();
  }

  public async getCompanyLogs() {
    const docPath = path.resolve("isolate-000001A595F92050-14492-v8.log");
    const doc = await open(docPath);
    for await (const line of doc.readLines()) {
      console.log(line);
    }

    return doc;
  }
}

export default CompanyController;

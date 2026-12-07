import { Company } from "@src/models/company";
import { Address, CreateCompany, CreateManyCompanies } from "@src/_interfaces/company";
import {
  findAll,
  findOne,
  destroy,
  update,
  bulkCreate,
  findOrCreate,
  create
} from "@src/_lib/sequelize/modelStatic";
import {
  CompaniesBadRequestError,
  ComapniesNotFoundError,
  ComapnyNotFoundError,
  ComapnyDeleteError,
  CompanyAlreadyExistRequestError,
  CompaniesUpdateBadRequestError,
  CompaniesAddressBadRequestError,
  CompaniesBulkCreateBadRequestError
} from "../errors";
import { CompanyAddress } from "@src/models/companyaddress";

// findOne() OR findOne<Company>()
//////////////////////////////////

export const getAllCompanies = async () => {
  const companies: Company[] = await findAll("Company", {
    include: [
      {
        model: CompanyAddress,
        as: "addresses"
      }
    ]
  });

  if (!companies) throw new ComapniesNotFoundError();

  return companies;
};

export const createOneCompany = async (data: CreateCompany) => {
  const company: Company | null = await create<Company>("Company", { ...data });

  if (!company) throw new CompaniesBadRequestError();

  return company;
};

export const findOrcreateOneCompany = async (data: Company) => {
  const [company, created] = await findOrCreate<Company>("Company", {
    where: {
      name: data.name
    },
    defaults: data
  });

  if (!created) throw new CompanyAlreadyExistRequestError();

  return company;
};

export const createOneCompanyAddress = async (companyId: number, data: Address) => {
  const company: Company | null = await findOne<Company>("Company", {
    where: {
      id: companyId
    }
  });

  if (company) {
    const addr = await company.createAddress({ ...data });
    if (!addr) throw new CompaniesAddressBadRequestError();
  }

  return company;
};

export const deleteOneCompanyAddress = async (companyId: number, addressId: number) => {
  const result = await destroy("CompanyAddress", {
    where: {
      id: addressId,
      Company_Id: companyId
    }
  });

  if (result === 0) throw new ComapnyDeleteError("Company address could not be deleted");

  return result;
};

export const destroyOneCompany = async (companyId: number) => {
  const company: Company | null = await findOne("Company", {
    where: {
      id: companyId
    }
  });

  if (!company) throw new ComapniesNotFoundError();

  if (company) {
    await company.destroy();
  }

  return company;
};

export const insertManyCompanies = async (data: CreateManyCompanies) => {
  const companies: Company[] = await bulkCreate("Company", [...data]);

  if (!companies) throw new CompaniesBulkCreateBadRequestError();

  return companies;
};

export const replaceOneCompany = async (companyId: number, data: CreateCompany) => {
  const [success, document] = await update(
    "Company",
    { ...data },
    {
      where: { id: companyId },
      returning: true
    }
  );

  if (success === 0) throw new CompaniesUpdateBadRequestError();

  return document;
};

export const getOneCompany = async (companyId: number) => {
  const company = await findOne<Company>("Company", {
    where: {
      id: companyId
    }
  });

  if (!company) throw new ComapnyNotFoundError();

  return company;
};

export const updateOneCompany = async (companyId: number, data: CreateCompany) => {
  const [success, document] = await update<Company>(
    "Company",
    { ...data },
    {
      where: {
        id: companyId
      },
      returning: true
    }
  );

  if (success === 0) throw new CompaniesUpdateBadRequestError();

  return document;
};

export const deleteOneCompany = async (companyId: string) => {
  const document = await destroy("Company", {
    where: {
      id: companyId
    }
  });

  if (document === 0) throw new ComapnyDeleteError("Company could not be deleted");

  return document;
};

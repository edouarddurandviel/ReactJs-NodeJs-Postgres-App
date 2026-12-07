import { CustomError } from "@src/_lib/errors";

export class ComapnyNotFoundError extends CustomError {
  statusCode = 404;
  constructor() {
    super("Company not found");
    this.name = this.constructor.name;
  }
}

export class ComapnyDeleteError extends CustomError {
  statusCode = 404;
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class ComapniesNotFoundError extends CustomError {
  statusCode = 404;
  constructor() {
    super("Companies not found");
    this.name = this.constructor.name;
  }
}

export class CompaniesBadRequestError extends CustomError {
  statusCode = 404;
  constructor() {
    super("Could not create company");
    this.name = this.constructor.name;
  }
}

export class CompaniesBulkCreateBadRequestError extends CustomError {
  statusCode = 404;
  constructor() {
    super("Could not create companies");
    this.name = this.constructor.name;
  }
}

export class CompaniesUpdateBadRequestError extends CustomError {
  statusCode = 404;
  constructor() {
    super("Could not update company");
    this.name = this.constructor.name;
  }
}

export class CompaniesAddressBadRequestError extends CustomError {
  statusCode = 404;
  constructor() {
    super("Could not create company address");
    this.name = this.constructor.name;
  }
}

//
export class CompanyAlreadyExistRequestError extends CustomError {
  statusCode = 404;
  constructor() {
    super("Could not create company. It already exist");
    this.name = this.constructor.name;
  }
}

export class CompaniesFilesBadRequestError extends CustomError {
  statusCode = 404;
  constructor() {
    super(`Image files are mandatory`);
    this.name = this.constructor.name;
  }
}

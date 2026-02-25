import { ConfigService } from 'src/app/services/config.service';
import { environment } from 'src/environments/environment';

export interface PaginationInfo {
  pageSizeOptions: number[];
  pageNumber: number;
  pageSize: number;
  sortBy: string;
  sortOrder: string;
  totalPages: number;
  totalElements: number;
  searchKeyword: string;
  category: string;
  fromDate: string;
  toDate: string;
}

export class PaginationObj implements PaginationInfo {

  constructor() {
    this.pageSizeOptions = environment.defaultPageSizeOptions;
    this.pageNumber = environment.defaultPageNumber;
    this.pageSize = environment.defaultPageSize;
    this.sortBy = environment.defaultSortBy;
    this.sortOrder = environment.defaultSortOrder;
    this.totalPages = this.pageNumber;
    this.totalElements = 0;
    this.searchKeyword = '';
    this.toDate = '';
    this.fromDate = '';
    this.category = '0';
  }

  pageSizeOptions: number[];
  pageNumber: number;
  pageSize: number;
  sortBy: string;
  sortOrder: string;
  totalPages: number;
  totalElements: number;
  searchKeyword: string;
  category: string;
  fromDate: string;
  toDate: string;
}

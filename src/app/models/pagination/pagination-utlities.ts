import { ConfigService } from 'src/app/services/config.service';
import { environment } from 'src/environments/environment';
import { PaginationObj } from './pagination-info';


export class PaginationUtilities {

    constructor(
      private config: ConfigService
    ) { }
  
    public static urlBuilder(urlPrefix: string, paginationObj: PaginationObj): string {
      const base = (this.url ? this.url : environment.apiEndpointRdbms) + urlPrefix;
      const pnumber = '/' + paginationObj.pageNumber;
      const psize = '?pageSize=' + paginationObj.pageSize;
      const sBy = '&sortBy=' + paginationObj.sortBy;
      const sOrder = '&sortOrder=' + paginationObj.sortOrder;
      const sKeyword = '&searchKeyword=' + paginationObj.searchKeyword;
      return base + pnumber + psize + sBy + sOrder + sKeyword;
    }
  
  
    static url;
    public static giveConfig(url: string) {
      this.url = url
    }
  
    public static urlBuilderRdbms(urlPrefix: string, paginationObj: PaginationObj): string {
      const base = (this.url ? this.url : environment.apiEndpointRdbms) + urlPrefix;
      const pnumber = '/' + paginationObj.pageNumber;
      const psize = '?pageSize=' + paginationObj.pageSize;
      const sBy = '&sortBy=' + paginationObj.sortBy;
      const sOrder = '&sortOrder=' + paginationObj.sortOrder;
      const sKeyword = '&searchKeyword=' + paginationObj.searchKeyword;
      return base + pnumber + psize + sBy + sOrder + sKeyword;
    }
  }
  
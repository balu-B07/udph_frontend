// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  apiEndpointRdbms: "http://206.189.140.49:5000/admin/api/",
  defaultPageSize: 10,
  defaultPageNumber: 1,
  defaultSortBy: 'createdDate',
  defaultSortOrder: 'DESC',
  defaultPageSizeOptions: [ 10, 20, 30, 50, 100]
};



/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.

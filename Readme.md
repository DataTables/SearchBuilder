# SearchBuilder

SearchBuilder adds user defined complex search to the DataTable with the capability to search the DataTable by creating groups and conditions. This offers more advanced search controls than is currently offered by [SearchPanes](/extensions/searchpanes) or the core DataTables functionality. It is possible to set logic types for groups and apply a variety of conditions.


## Installation

The primary way to obtain SearchBuilder is to use the [DataTables download builder](https://datatables.net/download/) and select the "SearchBuilder" option, along with any other components (and styling) you want to use in your tables.

The download builder provides instructions for how to use the software via the [DataTables CDN](https://cdn.datatables.net), or via a package manager such as NPM ([`datatables.net-searchbuilder`](https://www.npmjs.com/package/datatables.net-searchbuilder)).

See the [documentation](https://datatables.net/manual/extensions/searchbuilder/installation) for full details.


## Basic Usage

SearchBuilder is initialised by placing a `Q` into the DataTables [`dom`](https://datatables.net/reference/option/dom) option. Further options can be specified using this option as an object - see the documentation for details. For example:

```js
new DataTable('#example', {
    layout: {
        top: 'searchBuilder'
    }
});
```


## Documentation / Support

* [Documentation](https://datatables.net/extensions/searchbuilder/)
* [DataTables support forums](http://datatables.net/forums)


## GitHub

If you fancy getting involved with the development of SearchBuilder and help make it better, please refer to its [GitHub repo](https://github.com/DataTables/SearchBuilder)

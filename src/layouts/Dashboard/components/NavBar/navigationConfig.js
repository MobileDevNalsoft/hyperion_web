/* eslint-disable react/no-multi-comp */
/* eslint-disable react/display-name */
import ExportIcon from '@material-ui/icons/GetApp';
import ImportIcon from '@material-ui/icons/Publish';

export default [
  {
    title: 'Pages',
    pages: [
      {
        title: 'P&L Export Data',
        href: '/plexport',
        icon: ExportIcon
      },
      {
        title: 'NWC Export Data',
        href: '/nwcexport',
        icon: ExportIcon
      },
      {
        title: 'Hyperion Import Data',
        href: '/hpimport',
        icon: ImportIcon
      },
    ]
  }
];

/**
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */

const sidebars = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Introducción',
      items: [
        'introduccion/intro',
      ],
    },

    {
      type: 'category',
      label: 'Acceso',
      items: [
        'acceso/ingresar',
        'acceso/registro',
        'acceso/mi-cuenta',
      ],
    },

    {
      type: 'category',
      label: 'Productos',
      items: [
        'productos/intro',
        'productos/alojamiento',
        'productos/paquetes',
        'productos/traslados',
        'productos/excursiones',
        'productos/asistencia',
      ],
    },

    // {
    //   type: 'category',
    //   label: 'Grupos',
    //   items: [
    //     'grupos/index',
    //   ],
    // },

    // {
    //   type: 'category',
    //   label: 'Cotizaciones',
    //   items: [
    //     'cotizaciones/index',
    //     'cotizaciones/crear',
    //     'cotizaciones/administrar',
    //   ],
    // },

    // {
    //   type: 'category',
    //   label: 'Reservas',
    //   items: [
    //     'reservas/index',
    //     'reservas/filtros',
    //     'reservas/pagos',
    //     'reservas/vencimientos',
    //   ],
    // },

    // {
    //   type: 'category',
    //   label: 'Soporte',
    //   items: [
    //     'soporte/index',
    //   ],
    // },
  ],
};

module.exports = sidebars;

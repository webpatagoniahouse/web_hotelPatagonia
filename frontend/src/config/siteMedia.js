export const siteMedia = {
  home: {
    hero: {
      video: '/videos/videohero.mp4',
      poster: '/images/refugioHome.png',
    },
    ecosystem: [
      {
        id: 'refugio',
        img: '/images/refugioHome.png',
        link: '/habitaciones',
      },
      {
        id: 'exploracion',
        img: '/images/exploracionHome.png',
        link: '/experiencias/salvaje-corazon',
      },
      {
        id: 'gastronomia',
        img: '/images/gastronomiaHome.png',
        link: '/gastronomia',
      },
    ],
    roomsPreview: {
      standard: {
        image: '/images/habitacionStandard.png',
        path: '/habitaciones/standard',
      },
      superior: {
        image: '/images/habitacionSuperior.png',
        path: '/habitaciones/superior',
      },
      'junior-suite': {
        image: '/images/habitacionJuniorSuite.png',
        path: '/habitaciones/junior-suite',
      },
      apartment: {
        image: '/images/habitacionApartment.png',
        path: '/habitaciones/apartment',
      },
    },
    ctaBanner: {
      image: '/images/bannerHome.png',
      link: '#reservas',
    },
    experiences: {
      salvaje: {
        image: '/images/salvajeCorazon/tour1.png', // cambia aquí una sola vez si usas otra foto
        link: '/experiencias/salvaje-corazon',
      },
      gastronomy: {
        image: '/images/borekHome.png',
        link: '#borek',
      },
    },
    locationMap: {
      image: '/images/ubicacionHome.png',
    },
  },
};
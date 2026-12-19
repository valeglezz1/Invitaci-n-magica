
export const invitation = {
  images: {
    castle: '/src/assets/105088.jpg',
    parchment: '/src/assets/carta-frente.jpg',
    parchmentInner: '/src/assets/carta-reverso.jpg',
    sortingHat: '',
  },

  scene1: {
    title: 'Que esta Navidad no falte la magia',
    front: {
      header: 'Colegio Hogwarts de Magia y Hechicería',
      body: 'Nos complace informarle que ha sido invitado(a) al Recalentado de Magia.',
      hint: 'Una invitación especial te espera...',
    },
    back: {
      sealText: 'H',
      message: 'Una invitación especial ha llegado para ti.',
      button: 'Abrir carta',
    },
    flipButton: 'Voltea la carta',
  },

  scene2: {
    crestText: 'H',
    crestMotto: 'Draco dormiens nunquam titillandus',
    instruction: 'Toca el sello para abrir el sobre',
    address: {
      name: 'A un invitado muy especial',
      lines: ['Cuarto Navideño', 'Recalentado de Magia'],
    },
  },

  scene3: {
    heading: 'Que esta Navidad no falte la magia',
    body: [
      'Colegio Hogwarts de Magia y Hechicería:',
      'Nos complace informarle que ha sido invitado(a) para asistir al Recalentado de Magia.',
      'Su presencia es requerida para un evento mágico e inolvidable. Por favor, guarde la fecha:',
    ],
    date: 'Viernes 25 de diciembre',
    closing: '¡Queremos ver el orgullo de tu casa!',
    countdown: {
      label: 'Faltan',
      units: { days: 'días', hours: 'horas', minutes: 'min', seconds: 'seg' },
      target: '2026-12-25T20:00:00',
    },
    hat: {
      title: 'El Sombrero Seleccionador',
      text: '¿Gryffindor, Slytherin, Ravenclaw o Hufflepuff? Toca el sombrero y descubre tu casa.',
      alt: 'Sombrero seleccionador',
    },
  },
} as const

export type Invitation = typeof invitation

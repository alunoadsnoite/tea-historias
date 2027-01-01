export const languages = { pt: 'Português', en: 'English', es: 'Español', fr: 'Français' } as const;
export type Language = keyof typeof languages;

const messages = {
  settings: ['Configurações', 'Settings', 'Configuración', 'Paramètres'],
  language: ['Idioma do aplicativo', 'App language', 'Idioma de la aplicación', 'Langue de l’application'],
  theme: ['Tema', 'Theme', 'Tema', 'Thème'],
  light: ['Claro', 'Light', 'Claro', 'Clair'],
  dark: ['Escuro', 'Dark', 'Oscuro', 'Sombre'],
  system: ['Automático', 'Automatic', 'Automático', 'Automatique'],
  reading: ['Ajustes de leitura', 'Reading settings', 'Ajustes de lectura', 'Réglages de lecture'],
  larger: ['Texto maior', 'Larger text', 'Texto más grande', 'Texte agrandi'],
  hide: ['Ocultar ilustrações', 'Hide illustrations', 'Ocultar ilustraciones', 'Masquer les illustrations'],
  contact: ['Contato com o desenvolvedor', 'Contact the developer', 'Contacto con el desarrollador', 'Contacter le développeur'],
  emailError: ['Não foi possível abrir um aplicativo de e-mail.', 'Could not open an email app.', 'No se pudo abrir una aplicación de correo.', 'Impossible d’ouvrir une application de messagerie.'],
  savePreferenceError: ['Não foi possível salvar a preferência. Tente novamente.', 'Could not save the preference. Try again.', 'No se pudo guardar la preferencia. Inténtalo de nuevo.', 'Impossible d’enregistrer la préférence. Réessayez.'],
  back: ['Voltar à biblioteca', 'Back to library', 'Volver a la biblioteca', 'Retour à la bibliothèque'],
  library: ['Biblioteca', 'Library', 'Biblioteca', 'Bibliothèque'],
  search: ['Buscar histórias', 'Search stories', 'Buscar historias', 'Rechercher des histoires'],
  all: ['Todas', 'All', 'Todas', 'Toutes'],
  favorites: ['Favoritos', 'Favorites', 'Favoritas', 'Favoris'],
  favorite: ['Favoritar', 'Add to favorites', 'Añadir a favoritas', 'Ajouter aux favoris'],
  unfavorite: ['Remover dos favoritos', 'Remove from favorites', 'Quitar de favoritas', 'Retirer des favoris'],
  empty: ['Nenhuma história neste filtro.', 'No stories match this filter.', 'Ninguna historia coincide con este filtro.', 'Aucune histoire ne correspond à ce filtre.'],
  loading: ['Carregando biblioteca', 'Loading library', 'Cargando biblioteca', 'Chargement de la bibliothèque'],
  retry: ['Tentar novamente', 'Try again', 'Intentar de nuevo', 'Réessayer'],
  health: ['Saúde', 'Health', 'Salud', 'Santé'],
  wellbeing: ['Bem-estar', 'Well-being', 'Bienestar', 'Bien-être'],
  work: ['Trabalho', 'Work', 'Trabajo', 'Travail'],
  transport: ['Transporte', 'Transport', 'Transporte', 'Transports'],
  dailyLife: ['Dia a dia', 'Daily life', 'Vida cotidiana', 'Vie quotidienne'],
  socialLife: ['Convivência', 'Social life', 'Vida social', 'Vie sociale'],
  category: ['Categoria', 'Category', 'Categoría', 'Catégorie'],
  newStory: ['Nova história', 'New story', 'Nueva historia', 'Nouvelle histoire'],
  editStory: ['Editar história', 'Edit story', 'Editar historia', 'Modifier l’histoire'],
  deleteStory: ['Excluir história', 'Delete story', 'Eliminar historia', 'Supprimer l’histoire'],
  title: ['Título da história', 'Story title', 'Título de la historia', 'Titre de l’histoire'],
  scene: ['Cena {n}', 'Scene {n}', 'Escena {n}', 'Scène {n}'],
  scenePosition: ['Cena {n} de {total}', 'Scene {n} of {total}', 'Escena {n} de {total}', 'Scène {n} sur {total}'],
  sceneTitle: ['Título da cena {n}', 'Title of scene {n}', 'Título de la escena {n}', 'Titre de la scène {n}'],
  sceneText: ['Texto da cena {n}', 'Text of scene {n}', 'Texto de la escena {n}', 'Texte de la scène {n}'],
  photoPrivacy: [
    'A foto escolhida é copiada para este app. Use fotos de crianças apenas quando tiver autorização. Ao apagar a cena ou a história, a cópia é removida se nenhuma outra cena a usar. A foto original fica na galeria.',
    'The selected photo is copied into this app. Use photos of children only with permission. Deleting the scene or story removes the copy if no other scene uses it. The original stays in your gallery.',
    'La foto elegida se copia en esta app. Usa fotos de menores solo con autorización. Al borrar la escena o la historia, se elimina la copia si ninguna otra escena la usa. El original queda en la galería.',
    'La photo choisie est copiée dans cette application. Utilisez les photos d’enfants uniquement avec autorisation. La copie est supprimée si aucune autre scène ne l’utilise. L’original reste dans la galerie.',
  ],
  choosePhoto: ['Escolher foto', 'Choose photo', 'Elegir foto', 'Choisir une photo'],
  changePhoto: ['Trocar foto', 'Change photo', 'Cambiar foto', 'Changer de photo'],
  chooseScenePhoto: ['Escolher foto da cena {n}', 'Choose photo for scene {n}', 'Elegir foto de la escena {n}', 'Choisir une photo pour la scène {n}'],
  changeScenePhoto: ['Trocar foto da cena {n}', 'Change photo for scene {n}', 'Cambiar foto de la escena {n}', 'Changer la photo de la scène {n}'],
  photoError: ['Não foi possível usar a foto. Tente outra imagem.', 'Could not use the photo. Try another image.', 'No se pudo usar la foto. Prueba con otra imagen.', 'Impossible d’utiliser la photo. Essayez une autre image.'],
  sceneIllustration: ['Ilustração da cena {n}', 'Illustration for scene {n}', 'Ilustración de la escena {n}', 'Illustration de la scène {n}'],
  sceneCount: ['{n} cena', '{n} scene', '{n} escena', '{n} scène'],
  scenesCount: ['{n} cenas', '{n} scenes', '{n} escenas', '{n} scènes'],
  sceneMoved: ['{name} agora na posição {n} de {total}.', '{name} is now at position {n} of {total}.', '{name} ahora está en la posición {n} de {total}.', '{name} est maintenant en position {n} sur {total}.'],
  moveUp: ['Subir cena {n}', 'Move scene {n} up', 'Subir la escena {n}', 'Monter la scène {n}'],
  moveDown: ['Descer cena {n}', 'Move scene {n} down', 'Bajar la escena {n}', 'Descendre la scène {n}'],
  removeScene: ['Remover cena {n}', 'Remove scene {n}', 'Quitar la escena {n}', 'Retirer la scène {n}'],
  addScene: ['Adicionar cena', 'Add scene', 'Añadir escena', 'Ajouter une scène'],
  previous: ['Cena anterior', 'Previous scene', 'Escena anterior', 'Scène précédente'],
  next: ['Próxima cena', 'Next scene', 'Siguiente escena', 'Scène suivante'],
  finish: ['Concluir história', 'Finish story', 'Terminar la historia', 'Terminer l’histoire'],
  save: ['Salvar história', 'Save story', 'Guardar historia', 'Enregistrer l’histoire'],
  noImage: ['Sem ilustração', 'No illustration', 'Sin ilustración', 'Sans illustration'],
  calendar: ['Calendário', 'Calendar', 'Calendario', 'Calendrier'],
  door: ['Porta', 'Door', 'Puerta', 'Porte'],
  chair: ['Cadeira', 'Chair', 'Silla', 'Chaise'],
  pause: ['Pausa', 'Pause', 'Pausa', 'Pause'],
  done: ['Conclusão', 'Completion', 'Finalización', 'Fin'],
  sound: ['Som', 'Sound', 'Sonido', 'Son'],
  note: ['Anotação', 'Note', 'Nota', 'Note'],
  discardQuestion: ['Descartar as alterações?', 'Discard changes?', '¿Descartar los cambios?', 'Abandonner les modifications ?'],
  unsaved: ['As mudanças desta edição ainda não foram salvas.', 'Your changes have not been saved yet.', 'Los cambios aún no se han guardado.', 'Vos modifications n’ont pas encore été enregistrées.'],
  keepEditing: ['Continuar editando', 'Keep editing', 'Seguir editando', 'Continuer la modification'],
  discard: ['Descartar', 'Discard', 'Descartar', 'Abandonner'],
  deleteQuestion: ['Excluir história?', 'Delete story?', '¿Eliminar la historia?', 'Supprimer l’histoire ?'],
  deleteDetails: ['“{title}” e seu progresso serão apagados deste dispositivo.', '“{title}” and its progress will be deleted from this device.', '«{title}» y su progreso se eliminarán de este dispositivo.', '« {title} » et sa progression seront supprimés de cet appareil.'],
  cancel: ['Cancelar', 'Cancel', 'Cancelar', 'Annuler'],
  delete: ['Excluir', 'Delete', 'Eliminar', 'Supprimer'],
  required: ['Preencha o título, a categoria e o título e texto de cada cena.', 'Enter the story title and category, and a title and text for each scene.', 'Escribe el título y la categoría, y el título y texto de cada escena.', 'Saisissez le titre et la catégorie, puis le titre et le texte de chaque scène.'],
  libraryError: ['Não foi possível abrir a biblioteca. Tente novamente.', 'Could not open the library. Try again.', 'No se pudo abrir la biblioteca. Inténtalo de nuevo.', 'Impossible d’ouvrir la bibliothèque. Réessayez.'],
  editorError: ['Não foi possível abrir o editor. Tente novamente.', 'Could not open the editor. Try again.', 'No se pudo abrir el editor. Inténtalo de nuevo.', 'Impossible d’ouvrir l’éditeur. Réessayez.'],
  deleteError: ['Não foi possível excluir a história. Tente novamente.', 'Could not delete the story. Try again.', 'No se pudo eliminar la historia. Inténtalo de nuevo.', 'Impossible de supprimer l’histoire. Réessayez.'],
  saveError: ['Não foi possível salvar a história. Tente novamente.', 'Could not save the story. Try again.', 'No se pudo guardar la historia. Inténtalo de nuevo.', 'Impossible d’enregistrer l’histoire. Réessayez.'],
  favoriteError: ['Não foi possível atualizar os favoritos. Tente novamente.', 'Could not update favorites. Try again.', 'No se pudieron actualizar las favoritas. Inténtalo de nuevo.', 'Impossible de mettre à jour les favoris. Réessayez.'],
  storyError: ['Não foi possível abrir esta história. Tente novamente.', 'Could not open this story. Try again.', 'No se pudo abrir esta historia. Inténtalo de nuevo.', 'Impossible d’ouvrir cette histoire. Réessayez.'],
  progressError: ['Não foi possível salvar a leitura. Tente novamente.', 'Could not save your reading progress. Try again.', 'No se pudo guardar el progreso de lectura. Inténtalo de nuevo.', 'Impossible d’enregistrer votre progression. Réessayez.'],
} satisfies Record<string, [string, string, string, string]>;

const languageOrder: Language[] = ['pt', 'en', 'es', 'fr'];

/**
 * Idioma do sistema, limitado aos quatro que o app tem. Usado apenas no
 * primeiro início: depois disso vale o que a pessoa escolher em Configurações.
 */
export function systemLanguage(): Language {
  try {
    const locale = new Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase();
    const base = locale.split('-')[0];
    if ((languageOrder as string[]).includes(base)) return base as Language;
  } catch {
    // Sem Intl disponível: cai no inglês, o mais neutro dos quatro.
  }
  return 'en';
}

const index = { pt: 0, en: 1, es: 2, fr: 3 } as const;
export type Message = keyof typeof messages;

export function translate(language: Language, message: Message, values: Record<string, string | number> = {}) {
  return messages[message][index[language]].replace(/\{(\w+)\}/g, (placeholder, key: string) => {
    const value = values[key];
    return value === undefined ? placeholder : String(value);
  });
}

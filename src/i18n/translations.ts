export type Language = 'pt' | 'en' | 'es';

export const LANGUAGE_LABELS: Record<Language, { code: string; name: string; htmlLang: string }> = {
  pt: { code: 'PT', name: 'Português', htmlLang: 'pt-BR' },
  en: { code: 'EN', name: 'English', htmlLang: 'en' },
  es: { code: 'ES', name: 'Español', htmlLang: 'es' },
};

export interface Translations {
  // Meta & Brand
  pageTitle: string;
  brandSubtitle: string;
  infiltrator: string;
  civilian: string;
  civilians: string;
  infiltratorDesc: string;

  // Categories
  categories: Record<string, string>;

  // HomeView
  home: {
    eyebrow: string;
    subtitleBefore: string;
    subtitleAfter: string;
    codenameLabel: string;
    codenamePlaceholder: string;
    errShortName: string;
    errInvalidCode: string;
    createRoom: string;
    orJoinCode: string;
    codePlaceholder: string;
    join: string;
    playLocal1Phone: string;
    manualTitle: string;
    manualIntroBefore: string;
    manualIntroCount: string;
    manualIntroAfter: string;
    manualSec1Title: string;
    manualSec1CiviliansLabel: string;
    manualSec1CiviliansBody: string;
    manualSec1InfLabel: string;
    manualSec1InfBody: string;
    manualSec2Title: string;
    manualSec2Item1Before: string;
    manualSec2Item1Bold: string;
    manualSec2Item1After: string;
    manualSec2Item2: string;
    manualSec2Item2Ex: string;
    manualSec2Item2After: string;
    manualSec2TipLabel: string;
    manualSec2TipBody: string;
    manualSec3Title: string;
    manualSec3Item1Before: string;
    manualSec3Item1Bold1: string;
    manualSec3Item1Mid: string;
    manualSec3Item1Bold2: string;
    manualSec3Item1After: string;
    manualSec3Item2Before: string;
    manualSec3Item2Bold1: string;
    manualSec3Item2Mid1: string;
    manualSec3Item2VoteNobody: string;
    manualSec3Item2Mid2: string;
    manualSec3Item2Nobody: string;
    manualSec3Item2After: string;
    manualSec3Item3Before: string;
    manualSec3Item3Bold1: string;
    manualSec3Item3Mid: string;
    manualSec3Item3Bold2: string;
    manualSec3Item3After: string;
    manualSec3Item4Before: string;
    manualSec3Item4Bold1: string;
    manualSec3Item4Mid: string;
    manualSec3Item4Bold2: string;
    manualSec3Item4After: string;
    manualSec3Item5Before: string;
    manualSec3Item5Bold: string;
    manualSec3Item5After: string;
    manualSec4Title: string;
    manualSec4CivLabel: string;
    manualSec4CivBody: string;
    manualSec4InfLabel: string;
    manualSec4InfBody: string;
    manualModesTitle: string;
    manualModeOnlineLabel: string;
    manualModeOnlineBody: string;
    manualModeLocalLabel: string;
    manualModeLocalBody: string;
    installButton: string;
    installButtonBadge: string;
    deckFanTooltip: string;
    deckFanBadge: string;
    deckFanCta: string;
    footerLeft: string;
    footerRight: string;
  };

  // InstallAppModal
  install: {
    eyebrow: string;
    title: string;
    closeAria: string;
    introBefore: string;
    introMid: string;
    introTwoWays: string;
    introAfter: string;
    yourDevice: string;
    iosTitle: string;
    iosStep1Before: string;
    iosStep1Browser: string;
    iosStep1Mid: string;
    iosStep1Share: string;
    iosStep1After: string;
    iosStep2Before: string;
    iosStep2Action: string;
    iosStep3Before: string;
    iosStep3Action: string;
    iosStep3After: string;
    androidTitle: string;
    androidInstalled: string;
    androidInstallNow: string;
    androidStep1Before: string;
    androidStep1Browser: string;
    androidStep1Mid: string;
    androidStep1Menu: string;
    androidStep1After: string;
    androidStep2Before: string;
    androidStep2Action: string;
    androidStep2Alt: string;
    androidStep3Before: string;
    androidStep3Action: string;
    androidStep3After: string;
    dontShowAgain: string;
    gotItPlay: string;
  };

  // DeckGalleryModal
  deck: {
    title: string;
    locationsCount: (n: number) => string;
    subtitle: (main: number, extra: number, roles: number) => string;
    subtitleMainOnly: (main: number, roles: number) => string;
    closeAria: string;
    searchPlaceholder: string;
    filterAll: (n: number) => string;
    filterMain: (n: number) => string;
    filterExpansion: (n: number) => string;
    specialCards: string;
    hiddenRole: string;
    hiddenFace: string;
    cardBack: string;
    availableLocations: (shown: number, total: number) => string;
    noResults: (q: string) => string;
    rolesCount: (n: number) => string;
    packMain: string;
    packExpansion: string;
    rolesOfLocation: (n: number) => string;
    secretRole: string;
    futureMapsTitle: string;
    futureMapsDesc: string;
    futureMapsBadge: string;
  };

  // LobbyView
  lobby: {
    leave: string;
    reconnecting: string;
    roomOnline: string;
    localMode: string;
    roomCodeLabel: string;
    roomHintOnline: string;
    roomHintLocal: string;
    inviteFriends: string;
    shareText: (code: string) => string;
    shareTitle: (code: string) => string;
    linkCopied: string;
    copyLink: string;
    codeCopied: string;
    copyCode: string;
    playersTitle: (n: number) => string;
    addTestBot: string;
    you: string;
    host: string;
    testBot: string;
    removeAria: (name: string) => string;
    roundConfig: string;
    roundTimer: string;
    activeScenarios: (active: number, total: number) => string;
    mapsSectionTitle: string;
    adminSelectHint: string;
    viewerMapsHint: string;
    selectAllMaps: (n: number) => string;
    mapActiveBadge: string;
    mapOffBadge: string;
    inspectRolesAria: (name: string) => string;
    packAll: (n: number) => string;
    packMain: (n: number) => string;
    packExpansion: (n: number) => string;
    customize: string;
    hide: string;
    packBadgeMain: string;
    packBadgeExtra: string;
    startGame: string;
    minPlayersBefore: string;
    minPlayersBold: string;
    minPlayersAfter: string;
    waitingHost: string;
    waitingHostDesc: string;
  };

  // SecretCard
  card: {
    hideAria: string;
    revealAria: string;
    sealedDossier: string;
    holdToSee: string;
    tapToFlip: string;
    releaseToHideHint: string;
    onlyYouHint: string;
    secretIdentity: string;
    youAreThe: string;
    secretLocation: string;
    yourRole: string;
    releaseToHide: string;
    hideMyCard: string;
    holdToSeeCard: string;
    seeMyCard: string;
    useSimpleTap: string;
    holdMode: string;
    guessLocationArrow: string;
  };

  // LocationsPanel
  locations: {
    title: string;
    subtitleNormal: string;
    subtitleGuess: string;
    listViewAria: string;
    cardsViewAria: string;
    selectSecretBelow: string;
    figuredItOut: string;
    guessHintActive: string;
    guessHintIdle: string;
    cancel: string;
    guessLocation: string;
    searchPlaceholder: string;
    clearMarks: (n: number) => string;
    noResults: (q: string) => string;
    guessAction: string;
    markCrossedAria: string;
    viewRolesAria: string;
    rolesPossible: (n: number) => string;
    close: string;
    confirmModalEyebrow: string;
    confirmModalBody: string;
    back: string;
    confirmGuess: string;
  };

  // GameView
  game: {
    roomMatch: (code: string, n: number) => string;
    leave: string;
    matchEnded: string;
    infiltratorWins: string;
    civiliansWin: string;
    secretLocation: string;
    infiltratorWas: string;
    unknown: string;
    identityRevealed: string;
    matchRoles: string;
    eliminated: string;
    spectator: string;
    newMatch: string;
    backToLobby: string;
    waitingHostNext: string;
    roundShort: (n: number) => string;
    votingHeader: (time: string) => string;
    tallyHeader: string;
    pauseAria: string;
    resumeAria: string;
    leaveAria: string;
    votingOpenBanner: string;
    votingClosedBanner: string;
    firstQuestioner: string;
    activeEliminated: (active: number, elim: number) => string;
    paused: string;
    goToVoting: string;
    tabCard: string;
    tabLocations: (n: number) => string;
    tabVote: (votes: number) => string;
    youEliminatedTitle: string;
    youEliminatedDesc: string;
    spectatorTitle: string;
    spectatorDesc: string;
    voteResultEyebrow: (round: number) => string;
    eliminatedWasCivilianTitle: (name: string) => string;
    nobodyEliminatedTitle: string;
    voteCountLabel: (n: number) => string;
    voteNobody: string;
    voteNobodySub: string;
    votesUnit: (n: number) => string;
    outCivilianTag: string;
    twoPlayersWarning: string;
    continueGameBtn: (round: number, timer: string) => string;
    waitingHostContinue: string;
    votingRoundTitle: string;
    accuseInfiltratorTitle: string;
    votesRegistered: (cast: number, active: number) => string;
    votingRuleBannerBefore: string;
    votingRuleBannerMostVoted: string;
    votingRuleBannerMid: string;
    votingRuleBannerNobody: string;
    votingRuleBannerAfter: string;
    eliminatedCantVote: string;
    eliminatedCivilianBadge: string;
    tallyVotesBtn: string;
    lobbyBtn: string;
  };

  // PassAndPlayView (1 Celular)
  local: {
    back: string;
    badge: string;
    title: string;
    subtitle: string;
    playersTitle: (n: number) => string;
    minPlayers: string;
    defaultPlayer: (n: number) => string;
    addPlayerPlaceholder: string;
    add: string;
    removeAria: (name: string) => string;
    timerTitle: string;
    activeScenarios: (active: number, total: number) => string;
    startDealBtn: string;
    agentProgress: (current: number, total: number) => string;
    cancel: string;
    secretCardOf: string;
    passPhoneTo: string;
    sealedCard: string;
    onlyPlayerCanLook: (name: string) => string;
    tapBelowToFlip: string;
    imPlayerSeeCard: (name: string) => string;
    hideAndStartTimer: string;
    hideAndPassTo: (name: string) => string;
    headerTag: (round: number) => string;
    playersBtn: string;
    firstQuestioner: string;
    activeCount: (active: number, elim: number) => string;
    startVotingBtn: string;
    cancelGuessBtn: string;
    infiltratorGuessBtn: string;
    votingHeaderTag: (round: number) => string;
    infiltratorGuessShort: string;
    timeUpVotingTitle: string;
    votingRoundTitle: string;
    votingDescBefore: string;
    votingDesc2Min: string;
    votingDescMid1: string;
    votingDescNobody: string;
    votingDescMid2: string;
    votingDescMostVoted: string;
    votingDescAfter: string;
    modeTable: string;
    modeSecret: string;
    registerVotesHint: string;
    votesProgress: (cast: number, max: number) => string;
    tallyBtn: string;
    backToTimerBtn: string;
    secretVoteProgress: (curr: number, total: number) => string;
    choiceOf: (name: string) => string;
    passToVote: (name: string) => string;
    imPlayerVoteNow: (name: string) => string;
    dontEliminateSub: string;
    voteArrow: string;
    tallyHeading: (n: number) => string;
    continueBtn: (round: number, timer: string) => string;
    matchEndedTag: string;
    identityLabel: string;
    newMatchSamePlayers: string;
    editPlayers: string;
  };

  // Dynamic Engine Outcomes & Reasons
  outcomes: {
    noVotes: string;
    allVotedNobody: (n: number) => string;
    majorityNobody: (nobody: number, top: number, name: string) => string;
    tieWithNobody: (nobody: number, name: string, top: number) => string;
    tieBetweenPlayers: (name1: string, name2: string, votes: number) => string;
    eliminatedSpy: (name: string, votes: number) => string;
    eliminatedCivilian: (name: string, votes: number) => string;
    timeoutAutoNobody: (n: number) => string;
    spyGuessedRight: (locName: string) => string;
    spyGuessedWrong: (guessedName: string, secretName: string) => string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  pt: {
    pageTitle: 'Dossiê Oculto · Jogo de Dedução Social',
    brandSubtitle: 'Dedução Social',
    infiltrator: 'Infiltrado',
    civilian: 'Civil',
    civilians: 'Civis',
    infiltratorDesc:
      'Você não sabe o local. Ouça as perguntas, disfarce suas respostas e descubra onde todos estão.',
    categories: {
      Cultura: 'Cultura',
      Operações: 'Operações',
      Trânsito: 'Trânsito',
      Urbano: 'Urbano',
      Lazer: 'Lazer',
      Gala: 'Gala',
      Aventura: 'Aventura',
    },
    home: {
      eyebrow: 'Dedução Social · 21 Mapas · 168 Papéis',
      subtitleBefore:
        'Um jogo multiplayer de investigação e dedução social. Todos conhecem o local secreto e sua função — exceto o ',
      subtitleAfter: '.',
      codenameLabel: 'Seu Codinome',
      codenamePlaceholder: 'Ex.: Agente Silva',
      errShortName: 'Digite seu codinome (pelo menos 2 letras) para continuar.',
      errInvalidCode: 'Informe um código de sala válido (4 a 6 caracteres).',
      createRoom: 'Criar Nova Sala',
      orJoinCode: 'ou entrar com código',
      codePlaceholder: 'CÓDIGO',
      join: 'Entrar',
      playLocal1Phone: 'Jogar Localmente (1 Celular)',
      manualTitle: 'Manual do Jogo & Regras',
      manualIntroBefore: ' é um jogo de dedução social para ',
      manualIntroCount: '3 a 10 jogadores',
      manualIntroAfter:
        ': todo mundo está no mesmo lugar secreto, menos uma pessoa tentando se passar por alguém dali.',
      manualSec1Title: '1. Os Papéis',
      manualSec1CiviliansLabel: 'Civis (a maioria):',
      manualSec1CiviliansBody:
        ' todos recebem o mesmo Local Secreto (entre 21 mapas principais) e uma Função específica daquele lugar.',
      manualSec1InfLabel: 'Infiltrado (1 jogador):',
      manualSec1InfBody:
        ' não sabe qual é o local secreto e precisa descobrir sem ser desmascarado.',
      manualSec2Title: '2. Rodada de Perguntas',
      manualSec2Item1Before: 'O jogo sorteia quem começa perguntando e inicia o cronômetro (',
      manualSec2Item1Bold: '5 a 8 minutos',
      manualSec2Item1After: ').',
      manualSec2Item2: 'Um jogador faz uma pergunta sobre o lugar para outro (ex.: ',
      manualSec2Item2Ex: '“Você trabalha aqui ou está visitando?”',
      manualSec2Item2After: '). Quem responde faz a próxima pergunta para outra pessoa.',
      manualSec2TipLabel: 'Dica:',
      manualSec2TipBody:
        ' Civis devem provar que conhecem o lugar sem entregar o local de bandeja. O Infiltrado deve blefar e acompanhar a aba Locais para deduzir o cenário.',
      manualSec3Title: '3. Rodada de Votação',
      manualSec3Item1Before: 'Quando o tempo chega a ',
      manualSec3Item1Bold1: '00:00',
      manualSec3Item1Mid: ' (ou ao abrir votação antes), o jogo ',
      manualSec3Item1Bold2: 'não acaba',
      manualSec3Item1After: ' — abre uma rodada de votação.',
      manualSec3Item2Before: 'Cada jogador ativo tem ',
      manualSec3Item2Bold1: '2 minutos',
      manualSec3Item2Mid1: ' para votar em um suspeito ou clicar em ',
      manualSec3Item2VoteNobody: 'Votar em Ninguém',
      manualSec3Item2Mid2: '. Quem não votar dentro dos 2 minutos vota em ',
      manualSec3Item2Nobody: 'Ninguém',
      manualSec3Item2After: ' automaticamente.',
      manualSec3Item3Before: 'Uma pessoa ',
      manualSec3Item3Bold1: 'só sai',
      manualSec3Item3Mid: ' se for a ',
      manualSec3Item3Bold2: 'única mais votada',
      manualSec3Item3After:
        ' (tendo mais votos que qualquer outro jogador e mais votos que Ninguém).',
      manualSec3Item4Before: 'Se a ',
      manualSec3Item4Bold1: 'maioria votar em Ninguém',
      manualSec3Item4Mid: ' (mesmo que uma minoria vote em alguém específico) ou houver ',
      manualSec3Item4Bold2: 'empate',
      manualSec3Item4After: ', ninguém sai e começa uma nova rodada com o tempo reiniciado.',
      manualSec3Item5Before: 'Se um ',
      manualSec3Item5Bold: 'Civil inocente',
      manualSec3Item5After:
        ' for o mais votado, ele sai da partida (não vota mais) e o jogo continua em uma nova rodada!',
      manualSec4Title: '4. Como o Jogo Termina',
      manualSec4CivLabel: 'Vitória dos Civis:',
      manualSec4CivBody:
        ' quando eliminam o Infiltrado na votação ou quando o Infiltrado arrisca um local e erra.',
      manualSec4InfLabel: 'Vitória do Infiltrado:',
      manualSec4InfBody:
        ' a qualquer momento (nas perguntas ou na votação), o Infiltrado pode arriscar o local secreto na aba Locais — se acertar, vence imediatamente!',
      manualModesTitle: 'Modos de Jogo',
      manualModeOnlineLabel: 'Online:',
      manualModeOnlineBody:
        ' crie uma sala, envie o link em Convidar Amigos e cada um vê a carta no próprio celular.',
      manualModeLocalLabel: '1 Celular (Passa o Celular):',
      manualModeLocalBody:
        ' cadastre os nomes no mesmo aparelho, veja as cartas passando o celular e vote na mesa ou em modo secreto.',
      installButton: 'Deixar na Tela Principal (iOS / Android)',
      installButtonBadge: 'Ver 2 formas',
      deckFanTooltip: 'Ver os 21 mapas principais e cartas do baralho',
      deckFanBadge: '21 Mapas · 168 Papéis',
      deckFanCta: 'Ver baralho completo →',
      footerLeft: '21 mapas principais · 168 papéis · Mais mapas em breve',
      footerRight: 'Salas Online · 1 Celular',
    },
    install: {
      eyebrow: 'Acesso Rápido no Celular',
      title: 'Deixe o jogo na Tela Principal',
      closeAria: 'Fechar aviso de instalação',
      introBefore: 'Adicione o ',
      introMid: ' como um aplicativo no seu celular para abrir em tela cheia com um toque — veja as ',
      introTwoWays: '2 formas',
      introAfter: ' abaixo:',
      yourDevice: 'Seu aparelho',
      iosTitle: '1. iPhone (iOS · Safari)',
      iosStep1Before: 'Abra este site no ',
      iosStep1Browser: 'Safari',
      iosStep1Mid: ' e toque no botão ',
      iosStep1Share: 'Compartilhar',
      iosStep1After: ' na barra inferior.',
      iosStep2Before: 'Role as opções para baixo e toque em ',
      iosStep2Action: 'Adicionar à Tela de Início',
      iosStep3Before: 'Toque em ',
      iosStep3Action: 'Adicionar',
      iosStep3After: ' no canto superior direito e pronto!',
      androidTitle: '2. Android (Chrome)',
      androidInstalled: 'Dossiê Oculto instalado na sua Tela Inicial!',
      androidInstallNow: 'Instalar Agora em 1 Toque',
      androidStep1Before: 'Abra no ',
      androidStep1Browser: 'Google Chrome',
      androidStep1Mid: ' e toque nos ',
      androidStep1Menu: '3 pontinhos',
      androidStep1After: ' no canto superior direito.',
      androidStep2Before: 'Toque em ',
      androidStep2Action: 'Adicionar à tela inicial',
      androidStep2Alt: '(ou Instalar aplicativo).',
      androidStep3Before: 'Confirme em ',
      androidStep3Action: 'Instalar / Adicionar',
      androidStep3After: ' — o ícone aparecerá na sua tela principal!',
      dontShowAgain: 'Não mostrar novamente',
      gotItPlay: 'Entendi, ir para o jogo',
    },
    deck: {
      title: 'Baralho do Jogo',
      locationsCount: (n) => `${n} Mapas`,
      subtitle: (main, extra, roles) =>
        `${main} cenários principais + ${extra} cenários extras · ${roles} papéis. Toque em uma carta para ver os papéis.`,
      subtitleMainOnly: (main, roles) =>
        `${main} mapas principais liberados · ${roles} papéis. Toque em uma carta para ver os papéis.`,
      closeAria: 'Fechar baralho',
      searchPlaceholder: 'Buscar mapa ou função...',
      filterAll: (n) => `Todos (${n})`,
      filterMain: (n) => `Principais (${n})`,
      filterExpansion: (n) => `Expansão (${n})`,
      specialCards: 'Cartas Especiais',
      hiddenRole: 'Papel Oculto',
      hiddenFace: 'Face Oculta',
      cardBack: 'Verso da Carta',
      availableLocations: (shown, total) => `Mapas Liberados (${shown} de ${total})`,
      noResults: (q) => `Nenhum mapa encontrado para "${q}".`,
      rolesCount: (n) => `${n} papéis`,
      packMain: 'Principal',
      packExpansion: 'Expansão',
      rolesOfLocation: (n) => `${n} Papéis deste Local`,
      secretRole: 'Papel Secreto',
      futureMapsTitle: 'Mais mapas chegarão em atualizações futuras!',
      futureMapsDesc:
        'No momento estão liberados apenas os 21 mapas principais. Novos mapas extras serão adicionados em breve em uma próxima atualização.',
      futureMapsBadge: 'Em breve · Atualização futura',
    },
    lobby: {
      leave: 'Sair',
      reconnecting: 'Reconectando',
      roomOnline: 'Sala Online',
      localMode: 'Modo Local',
      roomCodeLabel: 'Código da Sala Online',
      roomHintOnline: 'Envie o convite ou o código para seus amigos entrarem pelo celular.',
      roomHintLocal: 'Modo local ativo: abra outra aba neste navegador com este código.',
      inviteFriends: 'Convidar Amigos',
      shareText: (code) => `Bora jogar Dossiê Oculto! Entre na minha sala ${code}:`,
      shareTitle: (code) => `Dossiê Oculto · Sala ${code}`,
      linkCopied: 'Link copiado',
      copyLink: 'Copiar link',
      codeCopied: 'Copiado',
      copyCode: 'Copiar código',
      playersTitle: (n) => `Jogadores (${n}/10)`,
      addTestBot: 'Bot teste',
      you: 'você',
      host: 'Administrador',
      testBot: 'Bot de teste',
      removeAria: (name) => `Remover ${name}`,
      roundConfig: 'Mapas da Partida',
      roundTimer: 'Timer da Rodada',
      activeScenarios: (active, total) => `${active} de ${total} mapas ativos`,
      mapsSectionTitle: 'Mapas da Sala',
      adminSelectHint:
        'Você é o administrador: clique nos mapas abaixo para escolher quais podem cair na partida.',
      viewerMapsHint:
        'Veja os mapas selecionados para esta partida. Somente o administrador pode alterar a seleção.',
      selectAllMaps: (n) => `Selecionar todos (${n})`,
      mapActiveBadge: 'Ativo',
      mapOffBadge: 'Fora',
      inspectRolesAria: (name) => `Ver papéis de ${name}`,
      packAll: (n) => `Todos (${n})`,
      packMain: (n) => `${n} Principais`,
      packExpansion: (n) => `+${n} Expansão`,
      customize: 'Personalizar',
      hide: 'Ocultar',
      packBadgeMain: 'Principal',
      packBadgeExtra: 'Extra',
      startGame: 'Sortear Papéis e Iniciar',
      minPlayersBefore: 'Mínimo de ',
      minPlayersBold: '3 jogadores',
      minPlayersAfter:
        ' para sortear o Infiltrado. Convide amigos ou adicione agentes de teste ao lado.',
      waitingHost: 'Aguardando o administrador',
      waitingHostDesc: 'Assim que o administrador iniciar, sua carta secreta 2:3 aparecerá aqui.',
    },
    card: {
      hideAria: 'Ocultar carta secreta',
      revealAria: 'Virar e revelar carta secreta',
      sealedDossier: 'Dossiê Lacrado',
      holdToSee: 'Segure para ver',
      tapToFlip: 'Toque para virar',
      releaseToHideHint: 'Vira de volta ao soltar o dedo',
      onlyYouHint: 'Apenas você deve ver esta carta',
      secretIdentity: 'Identidade Secreta',
      youAreThe: 'Você é o',
      secretLocation: 'Local Secreto',
      yourRole: 'Sua Função',
      releaseToHide: 'Solte para ocultar',
      hideMyCard: 'Ocultar minha carta',
      holdToSeeCard: 'Segurar para ver carta',
      seeMyCard: 'Ver minha carta',
      useSimpleTap: 'Usar toque simples',
      holdMode: 'Modo segurar',
      guessLocationArrow: 'Arriscar local →',
    },
    locations: {
      title: 'Locais Possíveis',
      subtitleNormal: 'Toque para riscar suspeitas. Use o ícone de olho para ver os papéis.',
      subtitleGuess: 'Modo palpite ativo: escolha um local para encerrar a partida.',
      listViewAria: 'Visualização em lista',
      cardsViewAria: 'Visualizar cartas 2:3',
      selectSecretBelow: 'Selecione o local secreto abaixo',
      figuredItOut: 'Descobriu onde estão?',
      guessHintActive: 'Acertou: você vence na hora. Errou: civis vencem.',
      guessHintIdle: 'Como Infiltrado, você pode arriscar 1 palpite para vencer imediatamente.',
      cancel: 'Cancelar',
      guessLocation: 'Arriscar Local',
      searchPlaceholder: 'Filtrar local ou categoria...',
      clearMarks: (n) => `Limpar (${n})`,
      noResults: (q) => `Nenhum local encontrado para "${q}".`,
      guessAction: 'Arriscar',
      markCrossedAria: 'Riscar local',
      viewRolesAria: 'Ver papéis deste local',
      rolesPossible: (n) => `${n} papéis possíveis`,
      close: 'Fechar',
      confirmModalEyebrow: 'Palpite Definitivo do Infiltrado',
      confirmModalBody:
        'A partida será encerrada imediatamente para todos os jogadores. Se este for o local secreto, o Infiltrado vence. Caso contrário, os Civis vencem.',
      back: 'Voltar',
      confirmGuess: 'Confirmar palpite',
    },
    game: {
      roomMatch: (code, n) => `Sala ${code} · Partida #${n}`,
      leave: 'Sair',
      matchEnded: 'Partida Encerrada',
      infiltratorWins: 'Vitória do Infiltrado!',
      civiliansWin: 'Vitória dos Civis!',
      secretLocation: 'Local Secreto',
      infiltratorWas: 'O Infiltrado era',
      unknown: 'Desconhecido',
      identityRevealed: 'Identidade Revelada',
      matchRoles: 'Papéis da Partida',
      eliminated: 'Eliminado',
      spectator: 'Espectador',
      newMatch: 'Sortear Nova Partida',
      backToLobby: 'Voltar ao Lobby',
      waitingHostNext: 'Aguardando o anfitrião iniciar a próxima partida...',
      roundShort: (n) => `Rodada ${n}`,
      votingHeader: (time) => `VOTAÇÃO · ${time}`,
      tallyHeader: 'APURAÇÃO',
      pauseAria: 'Pausar timer',
      resumeAria: 'Retomar timer',
      leaveAria: 'Sair da sala',
      votingOpenBanner:
        'Votação aberta (2 min) — quem não votar a tempo vota em Ninguém automaticamente.',
      votingClosedBanner: 'Votação encerrada — confira o resultado abaixo.',
      firstQuestioner: 'Começa perguntando:',
      activeEliminated: (active, elim) =>
        `${active} ativos · ${elim} ${elim === 1 ? 'eliminado' : 'eliminados'}`,
      paused: 'Pausado',
      goToVoting: 'Ir para Votação',
      tabCard: 'Carta',
      tabLocations: (n) => `Locais (${n})`,
      tabVote: (votes) => `Votar${votes > 0 ? ` (${votes})` : ''}`,
      youEliminatedTitle: 'Você foi eliminado (Era Civil)',
      youEliminatedDesc:
        'Acompanhe o restante da partida em silêncio — o Infiltrado ainda está solto!',
      spectatorTitle: 'Você entrou como espectador',
      spectatorDesc:
        'A partida já estava em andamento. Você receberá sua carta na próxima partida!',
      voteResultEyebrow: (round) => `Resultado da Votação · Rodada ${round}`,
      eliminatedWasCivilianTitle: (name) => `${name} saiu — era Civil!`,
      nobodyEliminatedTitle: 'Ninguém foi eliminado!',
      voteCountLabel: (n) => `Contagem dos Votos (${n})`,
      voteNobody: 'Votar em Ninguém',
      voteNobodySub: 'Pular eliminação nesta rodada',
      votesUnit: (n) => `${n} ${n === 1 ? 'voto' : 'votos'}`,
      outCivilianTag: '(Saiu · Civil)',
      twoPlayersWarning:
        'Restam apenas 2 jogadores ativos. O jogo continua até o Infiltrado arriscar o local secreto!',
      continueGameBtn: (round, timer) => `Continuar Jogo · Rodada ${round} (${timer})`,
      waitingHostContinue: 'Aguardando o anfitrião iniciar a próxima rodada de perguntas...',
      votingRoundTitle: 'Rodada de Votação',
      accuseInfiltratorTitle: 'Acusar Infiltrado',
      votesRegistered: (cast, active) =>
        `${cast} de ${active} ${cast === 1 ? 'voto registrado' : 'votos registrados'}.`,
      votingRuleBannerBefore: 'Um jogador só sai se for o ',
      votingRuleBannerMostVoted: 'único mais votado',
      votingRuleBannerMid: '. Se a maioria votar em ',
      votingRuleBannerNobody: 'Ninguém',
      votingRuleBannerAfter: ' (ou empatar), ninguém sai e o jogo continua!',
      eliminatedCantVote: 'Você foi eliminado e não participa mais desta votação.',
      eliminatedCivilianBadge: 'Eliminado · Civil',
      tallyVotesBtn: 'Apurar Votação',
      lobbyBtn: 'Lobby',
    },
    local: {
      back: 'Voltar',
      badge: 'Dossiê Oculto · 1 Celular',
      title: 'Passa o Celular',
      subtitle:
        'Jogue presencialmente usando apenas um aparelho. Quando o tempo acabar, abre uma rodada de votação — o jogo só termina quando o Infiltrado descobre o local ou é eliminado!',
      playersTitle: (n) => `Jogadores (${n}/10)`,
      minPlayers: 'Mínimo 3',
      defaultPlayer: (n) => `Jogador ${n}`,
      addPlayerPlaceholder: 'Nome de novo jogador...',
      add: 'Adicionar',
      removeAria: (name) => `Remover ${name}`,
      timerTitle: 'Timer de Cada Rodada',
      activeScenarios: (active, total) => `Cenários Ativos (${active} de ${total})`,
      startDealBtn: 'Sortear Papéis e Passar o Celular',
      agentProgress: (curr, total) => `Agente ${curr} de ${total}`,
      cancel: 'Cancelar',
      secretCardOf: 'Carta secreta de',
      passPhoneTo: 'Passe o celular para',
      sealedCard: 'Carta Lacrada',
      onlyPlayerCanLook: (name) => `Só ${name} pode olhar`,
      tapBelowToFlip: 'Toque abaixo para virar sua carta',
      imPlayerSeeCard: (name) => `Sou ${name} — Ver carta`,
      hideAndStartTimer: 'Ocultar e iniciar o timer!',
      hideAndPassTo: (name) => `Ocultar e passar para ${name}`,
      headerTag: (round) => `1 Celular · R${round}`,
      playersBtn: 'Jogadores',
      firstQuestioner: 'Começa perguntando:',
      activeCount: (active, elim) =>
        `${active} ativos${elim > 0 ? ` · ${elim} ${elim === 1 ? 'eliminado' : 'eliminados'}` : ''}`,
      startVotingBtn: 'Iniciar Rodada de Votação',
      cancelGuessBtn: 'Cancelar palpite do Infiltrado',
      infiltratorGuessBtn: 'Infiltrado quer arriscar local',
      votingHeaderTag: (round) => `1 Celular · Votação R${round}`,
      infiltratorGuessShort: 'Infiltrado arriscar local',
      timeUpVotingTitle: 'Tempo Esgotado! Votação',
      votingRoundTitle: 'Rodada de Votação',
      votingDescBefore: 'Vocês têm ',
      votingDesc2Min: '2 minutos',
      votingDescMid1: ' para votar — quem não votar a tempo vai para ',
      votingDescNobody: 'Ninguém',
      votingDescMid2: ' automaticamente. Uma pessoa só sai se for a ',
      votingDescMostVoted: 'única mais votada',
      votingDescAfter: '!',
      modeTable: 'Contagem na Mesa',
      modeSecret: 'Voto Secreto',
      registerVotesHint: 'Registre os votos de cada jogador ativo:',
      votesProgress: (cast, max) => `${cast} / ${max} votos`,
      tallyBtn: 'Apurar Votação',
      backToTimerBtn: 'Voltar ao Timer',
      secretVoteProgress: (curr, total) => `Voto Secreto · ${curr} de ${total}`,
      choiceOf: (name) => `Escolha de ${name}`,
      passToVote: (name) => `Passe o celular para ${name}`,
      imPlayerVoteNow: (name) => `Sou ${name} — Votar agora`,
      dontEliminateSub: 'Não eliminar ninguém nesta rodada',
      voteArrow: 'Votar →',
      tallyHeading: (n) => `Apuração (${n} ${n === 1 ? 'voto' : 'votos'})`,
      continueBtn: (round, timer) => `Continuar Jogo · Rodada ${round} (${timer})`,
      matchEndedTag: 'Partida Encerrada · 1 Celular',
      identityLabel: 'IDENTIDADE',
      newMatchSamePlayers: 'Nova Partida (mesmos jogadores)',
      editPlayers: 'Editar Jogadores',
    },
    outcomes: {
      noVotes: 'Nenhum voto registrado. Ninguém foi eliminado e a partida continua!',
      allVotedNobody: (n) =>
        `Todos votaram em Ninguém (${n} ${n === 1 ? 'voto' : 'votos'}). Ninguém saiu e o jogo continua!`,
      majorityNobody: (nobody, top, name) =>
        `A maioria votou em Ninguém (${nobody} vs ${top} em ${name}). ${name} não sai e o jogo continua!`,
      tieWithNobody: (nobody, name, top) =>
        `Empate entre Ninguém (${nobody}) e ${name} (${top}). Ninguém foi eliminado e o jogo continua!`,
      tieBetweenPlayers: (name1, name2, votes) =>
        `Empate entre ${name1} e ${name2} (${votes} ${votes === 1 ? 'voto' : 'votos'} cada). Ninguém saiu e o jogo continua!`,
      eliminatedSpy: (name, votes) =>
        `${name} foi o(a) mais votado(a) (${votes} ${votes === 1 ? 'voto' : 'votos'}) e era o Infiltrado! Os Civis venceram!`,
      eliminatedCivilian: (name, votes) =>
        `${name} foi o(a) mais votado(a) (${votes} ${votes === 1 ? 'voto' : 'votos'}) e saiu da partida — mas era Civil inocente! O Infiltrado ainda está solto.`,
      timeoutAutoNobody: (n) =>
        ` (${n} ${n === 1 ? 'voto não registrado nos 2 min foi para Ninguém' : 'votos não registrados nos 2 min foram para Ninguém'}.)`,
      spyGuessedRight: (locName) => `O Infiltrado acertou o local secreto (${locName})!`,
      spyGuessedWrong: (guessedName, secretName) =>
        `O Infiltrado arriscou "${guessedName}", mas o local secreto era "${secretName}".`,
    },
  },

  en: {
    pageTitle: 'Dossiê Oculto · Social Deduction Game',
    brandSubtitle: 'Social Deduction',
    infiltrator: 'Infiltrator',
    civilian: 'Civilian',
    civilians: 'Civilians',
    infiltratorDesc:
      'You do not know the location. Listen to the questions, bluff your answers, and figure out where everyone is.',
    categories: {
      Cultura: 'Culture',
      Operações: 'Operations',
      Trânsito: 'Transit',
      Urbano: 'Urban',
      Lazer: 'Leisure',
      Gala: 'Gala',
      Aventura: 'Adventure',
    },
    home: {
      eyebrow: 'Social Deduction · 21 Maps · 168 Roles',
      subtitleBefore:
        'A multiplayer social deduction and investigation game. Everyone knows the secret location and their role — except the ',
      subtitleAfter: '.',
      codenameLabel: 'Your Codename',
      codenamePlaceholder: 'e.g., Agent Silva',
      errShortName: 'Enter your codename (at least 2 letters) to continue.',
      errInvalidCode: 'Enter a valid room code (4 to 6 characters).',
      createRoom: 'Create New Room',
      orJoinCode: 'or join with a code',
      codePlaceholder: 'CODE',
      join: 'Join',
      playLocal1Phone: 'Play Locally (1 Phone)',
      manualTitle: 'Game Manual & Rules',
      manualIntroBefore: ' is a social deduction game for ',
      manualIntroCount: '3 to 10 players',
      manualIntroAfter:
        ': everyone is at the same secret location, except one person trying to blend in.',
      manualSec1Title: '1. The Roles',
      manualSec1CiviliansLabel: 'Civilians (the majority):',
      manualSec1CiviliansBody:
        ' everyone gets the same Secret Location (out of 21 main maps) and a specific Role there.',
      manualSec1InfLabel: 'Infiltrator (1 player):',
      manualSec1InfBody:
        ' does not know the secret location and must deduce it without getting caught.',
      manualSec2Title: '2. Questioning Round',
      manualSec2Item1Before: 'The app picks who asks first and starts the timer (',
      manualSec2Item1Bold: '5 to 8 minutes',
      manualSec2Item1After: ').',
      manualSec2Item2: 'One player asks another a question about the place (e.g., ',
      manualSec2Item2Ex: '“Do you work here or are you visiting?”',
      manualSec2Item2After: '). Whoever answers asks the next question to someone else.',
      manualSec2TipLabel: 'Tip:',
      manualSec2TipBody:
        ' Civilians must prove they know the place without giving it away. The Infiltrator must bluff and check the Locations tab to deduce the scenario.',
      manualSec3Title: '3. Voting Round',
      manualSec3Item1Before: 'When the timer hits ',
      manualSec3Item1Bold1: '00:00',
      manualSec3Item1Mid: ' (or when voting is opened early), the game ',
      manualSec3Item1Bold2: 'does not end',
      manualSec3Item1After: ' — it opens a voting round.',
      manualSec3Item2Before: 'Each active player has ',
      manualSec3Item2Bold1: '2 minutes',
      manualSec3Item2Mid1: ' to vote for a suspect or tap ',
      manualSec3Item2VoteNobody: 'Vote Nobody',
      manualSec3Item2Mid2: '. Anyone who fails to vote within 2 minutes automatically votes for ',
      manualSec3Item2Nobody: 'Nobody',
      manualSec3Item2After: '.',
      manualSec3Item3Before: 'A player ',
      manualSec3Item3Bold1: 'is only eliminated',
      manualSec3Item3Mid: ' if they are the ',
      manualSec3Item3Bold2: 'sole most-voted player',
      manualSec3Item3After: ' (strictly more votes than every other player and more than Nobody).',
      manualSec3Item4Before: 'If the ',
      manualSec3Item4Bold1: 'majority votes Nobody',
      manualSec3Item4Mid: ' (even if a minority votes for a specific player) or there is a ',
      manualSec3Item4Bold2: 'tie',
      manualSec3Item4After: ', nobody leaves and a new round starts with a fresh timer.',
      manualSec3Item5Before: 'If an ',
      manualSec3Item5Bold: 'innocent Civilian',
      manualSec3Item5After:
        ' is eliminated, they sit out future votes and the match continues into a new round!',
      manualSec4Title: '4. How the Game Ends',
      manualSec4CivLabel: 'Civilians Win:',
      manualSec4CivBody:
        ' when they vote out the Infiltrator, or when the Infiltrator guesses the wrong location.',
      manualSec4InfLabel: 'Infiltrator Wins:',
      manualSec4InfBody:
        ' at any time (during questions or voting), the Infiltrator can guess the secret location in the Locations tab — guess right to win immediately!',
      manualModesTitle: 'Game Modes',
      manualModeOnlineLabel: 'Online:',
      manualModeOnlineBody:
        ' create a room, send the Invite Friends link, and everyone sees their card on their own phone.',
      manualModeLocalLabel: '1 Phone (Pass & Play):',
      manualModeLocalBody:
        ' add names on one device, pass the phone to peek at cards, and vote openly or secretly.',
      installButton: 'Add to Home Screen (iOS / Android)',
      installButtonBadge: 'See 2 ways',
      deckFanTooltip: 'Browse all 21 main maps and deck cards',
      deckFanBadge: '21 Maps · 168 Roles',
      deckFanCta: 'Browse full deck →',
      footerLeft: '21 main maps · 168 roles · More maps coming soon',
      footerRight: 'Online Rooms · 1 Phone',
    },
    install: {
      eyebrow: 'Quick Mobile Access',
      title: 'Add to Your Home Screen',
      closeAria: 'Close install guide',
      introBefore: 'Add ',
      introMid: ' as an app on your phone to launch full-screen in one tap — here are the ',
      introTwoWays: '2 ways',
      introAfter: ':',
      yourDevice: 'Your device',
      iosTitle: '1. iPhone (iOS · Safari)',
      iosStep1Before: 'Open this site in ',
      iosStep1Browser: 'Safari',
      iosStep1Mid: ' and tap the ',
      iosStep1Share: 'Share',
      iosStep1After: ' button on the bottom bar.',
      iosStep2Before: 'Scroll down and tap ',
      iosStep2Action: 'Add to Home Screen',
      iosStep3Before: 'Tap ',
      iosStep3Action: 'Add',
      iosStep3After: ' in the top-right corner — done!',
      androidTitle: '2. Android (Chrome)',
      androidInstalled: 'Dossiê Oculto installed on your Home Screen!',
      androidInstallNow: 'Install Now in 1 Tap',
      androidStep1Before: 'Open in ',
      androidStep1Browser: 'Google Chrome',
      androidStep1Mid: ' and tap the ',
      androidStep1Menu: '3 dots',
      androidStep1After: ' in the top-right corner.',
      androidStep2Before: 'Tap ',
      androidStep2Action: 'Add to Home screen',
      androidStep2Alt: '(or Install app).',
      androidStep3Before: 'Confirm ',
      androidStep3Action: 'Install / Add',
      androidStep3After: ' — the icon will appear on your home screen!',
      dontShowAgain: "Don't show again",
      gotItPlay: 'Got it, play now',
    },
    deck: {
      title: 'Game Deck',
      locationsCount: (n) => `${n} Maps`,
      subtitle: (main, extra, roles) =>
        `${main} main scenarios + ${extra} bonus scenarios · ${roles} roles. Tap any card to inspect its roles.`,
      subtitleMainOnly: (main, roles) =>
        `${main} unlocked main maps · ${roles} roles. Tap any card to inspect its roles.`,
      closeAria: 'Close deck',
      searchPlaceholder: 'Search map or role...',
      filterAll: (n) => `All (${n})`,
      filterMain: (n) => `Main (${n})`,
      filterExpansion: (n) => `Expansion (${n})`,
      specialCards: 'Special Cards',
      hiddenRole: 'Hidden Role',
      hiddenFace: 'Hidden Face',
      cardBack: 'Card Back',
      availableLocations: (shown, total) => `Unlocked Maps (${shown} of ${total})`,
      noResults: (q) => `No map found for "${q}".`,
      rolesCount: (n) => `${n} roles`,
      packMain: 'Main',
      packExpansion: 'Expansion',
      rolesOfLocation: (n) => `${n} Roles at this Location`,
      secretRole: 'Secret Role',
      futureMapsTitle: 'More maps are coming in future updates!',
      futureMapsDesc:
        'Right now only the 21 main maps are unlocked. Extra maps will be added soon in a future update.',
      futureMapsBadge: 'Coming soon · Future update',
    },
    lobby: {
      leave: 'Leave',
      reconnecting: 'Reconnecting',
      roomOnline: 'Online Room',
      localMode: 'Local Mode',
      roomCodeLabel: 'Online Room Code',
      roomHintOnline: 'Send the invite link or code so your friends can join on their phones.',
      roomHintLocal: 'Local mode active: open another tab in this browser with this code.',
      inviteFriends: 'Invite Friends',
      shareText: (code) => `Let's play Dossiê Oculto! Join my room ${code}:`,
      shareTitle: (code) => `Dossiê Oculto · Room ${code}`,
      linkCopied: 'Link copied',
      copyLink: 'Copy link',
      codeCopied: 'Copied',
      copyCode: 'Copy code',
      playersTitle: (n) => `Players (${n}/10)`,
      addTestBot: 'Test bot',
      you: 'you',
      host: 'Admin',
      testBot: 'Test bot',
      removeAria: (name) => `Remove ${name}`,
      roundConfig: 'Match Maps',
      roundTimer: 'Round Timer',
      activeScenarios: (active, total) => `${active} of ${total} active maps`,
      mapsSectionTitle: 'Room Maps',
      adminSelectHint:
        'You are the room admin: click any map below to choose which ones can appear in the match.',
      viewerMapsHint:
        'Browse the maps selected for this match. Only the room admin can change the selection.',
      selectAllMaps: (n) => `Select all (${n})`,
      mapActiveBadge: 'Active',
      mapOffBadge: 'Off',
      inspectRolesAria: (name) => `Inspect roles for ${name}`,
      packAll: (n) => `All (${n})`,
      packMain: (n) => `${n} Main`,
      packExpansion: (n) => `+${n} Expansion`,
      customize: 'Customize',
      hide: 'Hide',
      packBadgeMain: 'Main',
      packBadgeExtra: 'Extra',
      startGame: 'Deal Roles & Start',
      minPlayersBefore: 'Minimum ',
      minPlayersBold: '3 players',
      minPlayersAfter: ' needed to draw the Infiltrator. Invite friends or add test bots.',
      waitingHost: 'Waiting for admin',
      waitingHostDesc: 'As soon as the admin starts, your secret 2:3 card will appear here.',
    },
    card: {
      hideAria: 'Hide secret card',
      revealAria: 'Flip and reveal secret card',
      sealedDossier: 'Sealed Dossier',
      holdToSee: 'Hold to peek',
      tapToFlip: 'Tap to flip',
      releaseToHideHint: 'Flips back when you release',
      onlyYouHint: 'Only you should see this card',
      secretIdentity: 'Secret Identity',
      youAreThe: 'You are the',
      secretLocation: 'Secret Location',
      yourRole: 'Your Role',
      releaseToHide: 'Release to hide',
      hideMyCard: 'Hide my card',
      holdToSeeCard: 'Hold to view card',
      seeMyCard: 'View my card',
      useSimpleTap: 'Use simple tap',
      holdMode: 'Hold mode',
      guessLocationArrow: 'Guess location →',
    },
    locations: {
      title: 'Possible Locations',
      subtitleNormal: 'Tap to cross off suspects. Use the eye icon to view roles.',
      subtitleGuess: 'Guess mode active: select a location to end the match.',
      listViewAria: 'List view',
      cardsViewAria: '2:3 card view',
      selectSecretBelow: 'Select the secret location below',
      figuredItOut: 'Figured out where you are?',
      guessHintActive: 'Correct: you win instantly. Wrong: Civilians win.',
      guessHintIdle: 'As the Infiltrator, you get 1 guess to win immediately.',
      cancel: 'Cancel',
      guessLocation: 'Guess Location',
      searchPlaceholder: 'Filter location or category...',
      clearMarks: (n) => `Clear (${n})`,
      noResults: (q) => `No location found for "${q}".`,
      guessAction: 'Guess',
      markCrossedAria: 'Cross out location',
      viewRolesAria: 'View roles for this location',
      rolesPossible: (n) => `${n} possible roles`,
      close: 'Close',
      confirmModalEyebrow: 'Final Infiltrator Guess',
      confirmModalBody:
        'The match will end immediately for all players. If this is the secret location, the Infiltrator wins. Otherwise, Civilians win.',
      back: 'Back',
      confirmGuess: 'Confirm guess',
    },
    game: {
      roomMatch: (code, n) => `Room ${code} · Match #${n}`,
      leave: 'Leave',
      matchEnded: 'Match Over',
      infiltratorWins: 'Infiltrator Wins!',
      civiliansWin: 'Civilians Win!',
      secretLocation: 'Secret Location',
      infiltratorWas: 'The Infiltrator was',
      unknown: 'Unknown',
      identityRevealed: 'Identity Revealed',
      matchRoles: 'Match Roles',
      eliminated: 'Eliminated',
      spectator: 'Spectator',
      newMatch: 'Start New Match',
      backToLobby: 'Back to Lobby',
      waitingHostNext: 'Waiting for the host to start the next match...',
      roundShort: (n) => `Round ${n}`,
      votingHeader: (time) => `VOTING · ${time}`,
      tallyHeader: 'RESULTS',
      pauseAria: 'Pause timer',
      resumeAria: 'Resume timer',
      leaveAria: 'Leave room',
      votingOpenBanner:
        'Voting open (2 min) — anyone who does not vote in time votes Nobody automatically.',
      votingClosedBanner: 'Voting closed — check the results below.',
      firstQuestioner: 'Asks first:',
      activeEliminated: (active, elim) => `${active} active · ${elim} eliminated`,
      paused: 'Paused',
      goToVoting: 'Start Vote',
      tabCard: 'Card',
      tabLocations: (n) => `Places (${n})`,
      tabVote: (votes) => `Vote${votes > 0 ? ` (${votes})` : ''}`,
      youEliminatedTitle: 'You were eliminated (Civilian)',
      youEliminatedDesc:
        'Watch the rest of the match quietly — the Infiltrator is still out there!',
      spectatorTitle: 'You joined as a spectator',
      spectatorDesc: 'The match was already underway. You will receive a card next match!',
      voteResultEyebrow: (round) => `Vote Result · Round ${round}`,
      eliminatedWasCivilianTitle: (name) => `${name} is out — Civilian!`,
      nobodyEliminatedTitle: 'Nobody was eliminated!',
      voteCountLabel: (n) => `Vote Breakdown (${n})`,
      voteNobody: 'Vote Nobody',
      voteNobodySub: 'Skip elimination this round',
      votesUnit: (n) => `${n} ${n === 1 ? 'vote' : 'votes'}`,
      outCivilianTag: '(Out · Civilian)',
      twoPlayersWarning:
        'Only 2 active players remain. The game continues until the Infiltrator guesses the secret location!',
      continueGameBtn: (round, timer) => `Continue Game · Round ${round} (${timer})`,
      waitingHostContinue: 'Waiting for the host to start the next questioning round...',
      votingRoundTitle: 'Voting Round',
      accuseInfiltratorTitle: 'Accuse Infiltrator',
      votesRegistered: (cast, active) =>
        `${cast} of ${active} ${cast === 1 ? 'vote cast' : 'votes cast'}.`,
      votingRuleBannerBefore: 'A player is only eliminated if they are the ',
      votingRuleBannerMostVoted: 'sole most-voted',
      votingRuleBannerMid: '. If the majority votes ',
      votingRuleBannerNobody: 'Nobody',
      votingRuleBannerAfter: ' (or there is a tie), nobody leaves and the game continues!',
      eliminatedCantVote: 'You were eliminated and can no longer vote.',
      eliminatedCivilianBadge: 'Eliminated · Civilian',
      tallyVotesBtn: 'Tally Votes',
      lobbyBtn: 'Lobby',
    },
    local: {
      back: 'Back',
      badge: 'Dossiê Oculto · 1 Phone',
      title: 'Pass & Play',
      subtitle:
        'Play in person with a single phone. When time runs out, a voting round opens — the game only ends when the Infiltrator guesses the location or gets voted out!',
      playersTitle: (n) => `Players (${n}/10)`,
      minPlayers: 'Min 3',
      defaultPlayer: (n) => `Player ${n}`,
      addPlayerPlaceholder: 'New player name...',
      add: 'Add',
      removeAria: (name) => `Remove ${name}`,
      timerTitle: 'Round Timer',
      activeScenarios: (active, total) => `Active Scenarios (${active} of ${total})`,
      startDealBtn: 'Deal Roles & Pass Phone',
      agentProgress: (curr, total) => `Agent ${curr} of ${total}`,
      cancel: 'Cancel',
      secretCardOf: 'Secret card for',
      passPhoneTo: 'Pass the phone to',
      sealedCard: 'Sealed Card',
      onlyPlayerCanLook: (name) => `Only ${name} may look`,
      tapBelowToFlip: 'Tap below to flip your card',
      imPlayerSeeCard: (name) => `I'm ${name} — View card`,
      hideAndStartTimer: 'Hide and start the timer!',
      hideAndPassTo: (name) => `Hide and pass to ${name}`,
      headerTag: (round) => `1 Phone · R${round}`,
      playersBtn: 'Players',
      firstQuestioner: 'Asks first:',
      activeCount: (active, elim) =>
        `${active} active${elim > 0 ? ` · ${elim} eliminated` : ''}`,
      startVotingBtn: 'Start Voting Round',
      cancelGuessBtn: 'Cancel Infiltrator guess',
      infiltratorGuessBtn: 'Infiltrator wants to guess',
      votingHeaderTag: (round) => `1 Phone · Vote R${round}`,
      infiltratorGuessShort: 'Infiltrator guess',
      timeUpVotingTitle: "Time's Up! Voting",
      votingRoundTitle: 'Voting Round',
      votingDescBefore: 'You have ',
      votingDesc2Min: '2 minutes',
      votingDescMid1: ' to vote — uncast votes automatically go to ',
      votingDescNobody: 'Nobody',
      votingDescMid2: '. A player only leaves if they are the ',
      votingDescMostVoted: 'sole most-voted',
      votingDescAfter: '!',
      modeTable: 'Table Tally',
      modeSecret: 'Secret Vote',
      registerVotesHint: 'Record votes for each active player:',
      votesProgress: (cast, max) => `${cast} / ${max} votes`,
      tallyBtn: 'Tally Votes',
      backToTimerBtn: 'Back to Timer',
      secretVoteProgress: (curr, total) => `Secret Vote · ${curr} of ${total}`,
      choiceOf: (name) => `${name}'s choice`,
      passToVote: (name) => `Pass the phone to ${name}`,
      imPlayerVoteNow: (name) => `I'm ${name} — Vote now`,
      dontEliminateSub: 'Do not eliminate anyone this round',
      voteArrow: 'Vote →',
      tallyHeading: (n) => `Results (${n} ${n === 1 ? 'vote' : 'votes'})`,
      continueBtn: (round, timer) => `Continue Game · Round ${round} (${timer})`,
      matchEndedTag: 'Match Over · 1 Phone',
      identityLabel: 'IDENTITY',
      newMatchSamePlayers: 'New Match (same players)',
      editPlayers: 'Edit Players',
    },
    outcomes: {
      noVotes: 'No votes cast. Nobody was eliminated and the match continues!',
      allVotedNobody: (n) =>
        `Everyone voted for Nobody (${n} ${n === 1 ? 'vote' : 'votes'}). Nobody leaves and the game continues!`,
      majorityNobody: (nobody, top, name) =>
        `The majority voted for Nobody (${nobody} vs ${top} for ${name}). ${name} stays and the game continues!`,
      tieWithNobody: (nobody, name, top) =>
        `Tie between Nobody (${nobody}) and ${name} (${top}). Nobody was eliminated and the game continues!`,
      tieBetweenPlayers: (name1, name2, votes) =>
        `Tie between ${name1} and ${name2} (${votes} ${votes === 1 ? 'vote' : 'votes'} each). Nobody leaves and the game continues!`,
      eliminatedSpy: (name, votes) =>
        `${name} received the most votes (${votes} ${votes === 1 ? 'vote' : 'votes'}) and was the Infiltrator! Civilians win!`,
      eliminatedCivilian: (name, votes) =>
        `${name} received the most votes (${votes} ${votes === 1 ? 'vote' : 'votes'}) and is out — but was an innocent Civilian! The Infiltrator is still loose.`,
      timeoutAutoNobody: (n) =>
        ` (${n} uncast ${n === 1 ? 'vote after 2 min went' : 'votes after 2 min went'} to Nobody.)`,
      spyGuessedRight: (locName) => `The Infiltrator guessed the secret location (${locName})!`,
      spyGuessedWrong: (guessedName, secretName) =>
        `The Infiltrator guessed "${guessedName}", but the secret location was "${secretName}".`,
    },
  },

  es: {
    pageTitle: 'Dossiê Oculto · Juego de Deducción Social',
    brandSubtitle: 'Deducción Social',
    infiltrator: 'Infiltrado',
    civilian: 'Civil',
    civilians: 'Civiles',
    infiltratorDesc:
      'No sabes cuál es el lugar. Escucha las preguntas, disimula tus respuestas y descubre dónde están todos.',
    categories: {
      Cultura: 'Cultura',
      Operações: 'Operaciones',
      Trânsito: 'Tránsito',
      Urbano: 'Urbano',
      Lazer: 'Ocio',
      Gala: 'Gala',
      Aventura: 'Aventura',
    },
    home: {
      eyebrow: 'Deducción Social · 21 Mapas · 168 Roles',
      subtitleBefore:
        'Un juego multijugador de investigación y deducción social. Todos conocen el lugar secreto y su rol — excepto el ',
      subtitleAfter: '.',
      codenameLabel: 'Tu Nombre en Clave',
      codenamePlaceholder: 'Ej.: Agente Silva',
      errShortName: 'Escribe tu nombre (al menos 2 letras) para continuar.',
      errInvalidCode: 'Ingresa un código de sala válido (4 a 6 caracteres).',
      createRoom: 'Crear Nueva Sala',
      orJoinCode: 'o entrar con código',
      codePlaceholder: 'CÓDIGO',
      join: 'Entrar',
      playLocal1Phone: 'Jugar Localmente (1 Celular)',
      manualTitle: 'Manual del Juego y Reglas',
      manualIntroBefore: ' es un juego de deducción social para ',
      manualIntroCount: '3 a 10 jugadores',
      manualIntroAfter:
        ': todos están en el mismo lugar secreto, menos una persona que intenta hacerse pasar por alguien de allí.',
      manualSec1Title: '1. Los Roles',
      manualSec1CiviliansLabel: 'Civiles (la mayoría):',
      manualSec1CiviliansBody:
        ' todos reciben el mismo Lugar Secreto (entre 21 mapas principales) y un Rol específico de ese lugar.',
      manualSec1InfLabel: 'Infiltrado (1 jugador):',
      manualSec1InfBody:
        ' no sabe cuál es el lugar secreto y debe descubrirlo sin ser descubierto.',
      manualSec2Title: '2. Ronda de Preguntas',
      manualSec2Item1Before: 'El juego sortea quién pregunta primero e inicia el cronómetro (',
      manualSec2Item1Bold: '5 a 8 minutos',
      manualSec2Item1After: ').',
      manualSec2Item2: 'Un jugador hace una pregunta sobre el lugar a otro (ej.: ',
      manualSec2Item2Ex: '“¿Trabajas aquí o estás de visita?”',
      manualSec2Item2After: '). Quien responde hace la siguiente pregunta a otra persona.',
      manualSec2TipLabel: 'Consejo:',
      manualSec2TipBody:
        ' Los Civiles deben demostrar que conocen el lugar sin delatarlo. El Infiltrado debe farolear y mirar la pestaña Lugares para deducir el escenario.',
      manualSec3Title: '3. Ronda de Votación',
      manualSec3Item1Before: 'Cuando el tiempo llega a ',
      manualSec3Item1Bold1: '00:00',
      manualSec3Item1Mid: ' (o al abrir votación antes), el juego ',
      manualSec3Item1Bold2: 'no termina',
      manualSec3Item1After: ' — se abre una ronda de votación.',
      manualSec3Item2Before: 'Cada jugador activo tiene ',
      manualSec3Item2Bold1: '2 minutos',
      manualSec3Item2Mid1: ' para votar por un sospechoso o pulsar ',
      manualSec3Item2VoteNobody: 'Votar por Nadie',
      manualSec3Item2Mid2: '. Quien no vote en 2 minutos vota por ',
      manualSec3Item2Nobody: 'Nadie',
      manualSec3Item2After: ' automáticamente.',
      manualSec3Item3Before: 'Una persona ',
      manualSec3Item3Bold1: 'solo sale',
      manualSec3Item3Mid: ' si es la ',
      manualSec3Item3Bold2: 'única más votada',
      manualSec3Item3After:
        ' (con más votos que cualquier otro jugador y más votos que Nadie).',
      manualSec3Item4Before: 'Si la ',
      manualSec3Item4Bold1: 'mayoría vota por Nadie',
      manualSec3Item4Mid: ' (aunque una minoría vote por alguien específico) o hay ',
      manualSec3Item4Bold2: 'empate',
      manualSec3Item4After: ', nadie sale y comienza una nueva ronda con el tiempo reiniciado.',
      manualSec3Item5Before: 'Si un ',
      manualSec3Item5Bold: 'Civil inocente',
      manualSec3Item5After:
        ' es el más votado, queda eliminado (ya no vota) y el juego continúa en una nueva ronda.',
      manualSec4Title: '4. Cómo Termina el Juego',
      manualSec4CivLabel: 'Victoria de los Civiles:',
      manualSec4CivBody:
        ' cuando eliminan al Infiltrado en la votación o cuando el Infiltrado arriesga un lugar y falla.',
      manualSec4InfLabel: 'Victoria del Infiltrado:',
      manualSec4InfBody:
        ' en cualquier momento (en preguntas o votación), el Infiltrado puede arriesgar el lugar secreto en la pestaña Lugares — si acierta, gana al instante.',
      manualModesTitle: 'Modos de Juego',
      manualModeOnlineLabel: 'Online:',
      manualModeOnlineBody:
        ' crea una sala, envía el enlace en Invitar Amigos y cada jugador ve su carta en su celular.',
      manualModeLocalLabel: '1 Celular (Pasa el Celular):',
      manualModeLocalBody:
        ' anota los nombres en un solo teléfono, pasen el celular para ver cartas y voten en la mesa o en secreto.',
      installButton: 'Agregar a Pantalla de Inicio (iOS / Android)',
      installButtonBadge: 'Ver 2 formas',
      deckFanTooltip: 'Ver los 21 mapas principales y cartas del mazo',
      deckFanBadge: '21 Mapas · 168 Roles',
      deckFanCta: 'Ver mazo completo →',
      footerLeft: '21 mapas principales · 168 roles · Más mapas próximamente',
      footerRight: 'Salas Online · 1 Celular',
    },
    install: {
      eyebrow: 'Acceso Rápido en el Móvil',
      title: 'Deja el juego en tu Pantalla Principal',
      closeAria: 'Cerrar aviso de instalación',
      introBefore: 'Agrega ',
      introMid: ' como aplicación en tu celular para abrirlo en pantalla completa con un toque — mira las ',
      introTwoWays: '2 formas',
      introAfter: ':',
      yourDevice: 'Tu dispositivo',
      iosTitle: '1. iPhone (iOS · Safari)',
      iosStep1Before: 'Abre este sitio en ',
      iosStep1Browser: 'Safari',
      iosStep1Mid: ' y toca el botón ',
      iosStep1Share: 'Compartir',
      iosStep1After: ' en la barra inferior.',
      iosStep2Before: 'Desliza hacia abajo y toca ',
      iosStep2Action: 'Agregar a inicio',
      iosStep3Before: 'Toca ',
      iosStep3Action: 'Agregar',
      iosStep3After: ' arriba a la derecha y ¡listo!',
      androidTitle: '2. Android (Chrome)',
      androidInstalled: '¡Dossiê Oculto instalado en tu Pantalla Principal!',
      androidInstallNow: 'Instalar Ahora en 1 Toque',
      androidStep1Before: 'Abre en ',
      androidStep1Browser: 'Google Chrome',
      androidStep1Mid: ' y toca los ',
      androidStep1Menu: '3 puntos',
      androidStep1After: ' arriba a la derecha.',
      androidStep2Before: 'Toca ',
      androidStep2Action: 'Agregar a pantalla principal',
      androidStep2Alt: '(o Instalar aplicación).',
      androidStep3Before: 'Confirma en ',
      androidStep3Action: 'Instalar / Agregar',
      androidStep3After: ' — ¡el ícono aparecerá en tu pantalla principal!',
      dontShowAgain: 'No volver a mostrar',
      gotItPlay: 'Entendido, ir al juego',
    },
    deck: {
      title: 'Mazo del Juego',
      locationsCount: (n) => `${n} Mapas`,
      subtitle: (main, extra, roles) =>
        `${main} escenarios principales + ${extra} escenarios extra · ${roles} roles. Toca una carta para ver sus roles.`,
      subtitleMainOnly: (main, roles) =>
        `${main} mapas principales disponibles · ${roles} roles. Toca una carta para ver sus roles.`,
      closeAria: 'Cerrar mazo',
      searchPlaceholder: 'Buscar mapa o rol...',
      filterAll: (n) => `Todos (${n})`,
      filterMain: (n) => `Principales (${n})`,
      filterExpansion: (n) => `Expansión (${n})`,
      specialCards: 'Cartas Especiales',
      hiddenRole: 'Rol Oculto',
      hiddenFace: 'Cara Oculta',
      cardBack: 'Reverso de Carta',
      availableLocations: (shown, total) => `Mapas Disponibles (${shown} de ${total})`,
      noResults: (q) => `No se encontró ningún mapa para "${q}".`,
      rolesCount: (n) => `${n} roles`,
      packMain: 'Principal',
      packExpansion: 'Expansión',
      rolesOfLocation: (n) => `${n} Roles de este Lugar`,
      secretRole: 'Rol Secreto',
      futureMapsTitle: '¡Llegarán más mapas en futuras actualizaciones!',
      futureMapsDesc:
        'Por ahora solo están disponibles los 21 mapas principales. Pronto agregaremos nuevos mapas extra en una próxima actualización.',
      futureMapsBadge: 'Próximamente · Futura actualización',
    },
    lobby: {
      leave: 'Salir',
      reconnecting: 'Reconectando',
      roomOnline: 'Sala Online',
      localMode: 'Modo Local',
      roomCodeLabel: 'Código de Sala Online',
      roomHintOnline: 'Envía la invitación o el código para que tus amigos entren desde el móvil.',
      roomHintLocal: 'Modo local activo: abre otra pestaña en este navegador con este código.',
      inviteFriends: 'Invitar Amigos',
      shareText: (code) => `¡Juguemos Dossiê Oculto! Entra a mi sala ${code}:`,
      shareTitle: (code) => `Dossiê Oculto · Sala ${code}`,
      linkCopied: 'Enlace copiado',
      copyLink: 'Copiar enlace',
      codeCopied: 'Copiado',
      copyCode: 'Copiar código',
      playersTitle: (n) => `Jugadores (${n}/10)`,
      addTestBot: 'Bot prueba',
      you: 'tú',
      host: 'Administrador',
      testBot: 'Bot de prueba',
      removeAria: (name) => `Eliminar a ${name}`,
      roundConfig: 'Mapas de la Partida',
      roundTimer: 'Temporizador',
      activeScenarios: (active, total) => `${active} de ${total} mapas activos`,
      mapsSectionTitle: 'Mapas de la Sala',
      adminSelectHint:
        'Eres el administrador: toca los mapas abajo para elegir cuáles pueden salir en la partida.',
      viewerMapsHint:
        'Mira los mapas seleccionados para esta partida. Solo el administrador puede cambiar la selección.',
      selectAllMaps: (n) => `Seleccionar todos (${n})`,
      mapActiveBadge: 'Activo',
      mapOffBadge: 'Fuera',
      inspectRolesAria: (name) => `Ver roles de ${name}`,
      packAll: (n) => `Todos (${n})`,
      packMain: (n) => `${n} Principales`,
      packExpansion: (n) => `+${n} Expansión`,
      customize: 'Personalizar',
      hide: 'Ocultar',
      packBadgeMain: 'Principal',
      packBadgeExtra: 'Extra',
      startGame: 'Sortear Roles e Iniciar',
      minPlayersBefore: 'Mínimo ',
      minPlayersBold: '3 jugadores',
      minPlayersAfter: ' para sortear al Infiltrado. Invita amigos o añade bots de prueba.',
      waitingHost: 'Esperando al administrador',
      waitingHostDesc: 'En cuanto el administrador inicie, tu carta secreta 2:3 aparecerá aquí.',
    },
    card: {
      hideAria: 'Ocultar carta secreta',
      revealAria: 'Voltear y revelar carta secreta',
      sealedDossier: 'Expediente Sellado',
      holdToSee: 'Mantén para ver',
      tapToFlip: 'Toca para voltear',
      releaseToHideHint: 'Se oculta al soltar el dedo',
      onlyYouHint: 'Solo tú debes ver esta carta',
      secretIdentity: 'Identidad Secreta',
      youAreThe: 'Eres el',
      secretLocation: 'Lugar Secreto',
      yourRole: 'Tu Rol',
      releaseToHide: 'Suelta para ocultar',
      hideMyCard: 'Ocultar mi carta',
      holdToSeeCard: 'Mantener para ver carta',
      seeMyCard: 'Ver mi carta',
      useSimpleTap: 'Usar toque simple',
      holdMode: 'Modo mantener',
      guessLocationArrow: 'Arriesgar lugar →',
    },
    locations: {
      title: 'Lugares Posibles',
      subtitleNormal: 'Toca para tachar sospechas. Usa el ícono del ojo para ver los roles.',
      subtitleGuess: 'Modo apuesta activo: elige un lugar para terminar la partida.',
      listViewAria: 'Vista de lista',
      cardsViewAria: 'Vista de cartas 2:3',
      selectSecretBelow: 'Selecciona el lugar secreto abajo',
      figuredItOut: '¿Descubriste dónde están?',
      guessHintActive: 'Si aciertas: ganas al instante. Si fallas: ganan los Civiles.',
      guessHintIdle: 'Como Infiltrado, puedes arriesgar 1 vez para ganar inmediatamente.',
      cancel: 'Cancelar',
      guessLocation: 'Arriesgar Lugar',
      searchPlaceholder: 'Filtrar lugar o categoría...',
      clearMarks: (n) => `Limpiar (${n})`,
      noResults: (q) => `No se encontró ningún lugar para "${q}".`,
      guessAction: 'Arriesgar',
      markCrossedAria: 'Tachar lugar',
      viewRolesAria: 'Ver roles de este lugar',
      rolesPossible: (n) => `${n} roles posibles`,
      close: 'Cerrar',
      confirmModalEyebrow: 'Apuesta Final del Infiltrado',
      confirmModalBody:
        'La partida terminará de inmediato para todos. Si este es el lugar secreto, gana el Infiltrado. Si no, ganan los Civiles.',
      back: 'Volver',
      confirmGuess: 'Confirmar apuesta',
    },
    game: {
      roomMatch: (code, n) => `Sala ${code} · Partida #${n}`,
      leave: 'Salir',
      matchEnded: 'Partida Terminada',
      infiltratorWins: '¡Victoria del Infiltrado!',
      civiliansWin: '¡Victoria de los Civiles!',
      secretLocation: 'Lugar Secreto',
      infiltratorWas: 'El Infiltrado era',
      unknown: 'Desconocido',
      identityRevealed: 'Identidad Revelada',
      matchRoles: 'Roles de la Partida',
      eliminated: 'Eliminado',
      spectator: 'Espectador',
      newMatch: 'Nueva Partida',
      backToLobby: 'Volver al Lobby',
      waitingHostNext: 'Esperando a que el anfitrión inicie la próxima partida...',
      roundShort: (n) => `Ronda ${n}`,
      votingHeader: (time) => `VOTACIÓN · ${time}`,
      tallyHeader: 'CONTEO',
      pauseAria: 'Pausar temporizador',
      resumeAria: 'Reanudar temporizador',
      leaveAria: 'Salir de la sala',
      votingOpenBanner:
        'Votación abierta (2 min) — quien no vote a tiempo vota por Nadie automáticamente.',
      votingClosedBanner: 'Votación cerrada — mira el resultado abajo.',
      firstQuestioner: 'Pregunta primero:',
      activeEliminated: (active, elim) =>
        `${active} activos · ${elim} ${elim === 1 ? 'eliminado' : 'eliminados'}`,
      paused: 'Pausado',
      goToVoting: 'Ir a Votación',
      tabCard: 'Carta',
      tabLocations: (n) => `Lugares (${n})`,
      tabVote: (votes) => `Votar${votes > 0 ? ` (${votes})` : ''}`,
      youEliminatedTitle: 'Fuiste eliminado (Era Civil)',
      youEliminatedDesc:
        'Sigue el resto de la partida en silencio — ¡el Infiltrado aún sigue libre!',
      spectatorTitle: 'Entraste como espectador',
      spectatorDesc:
        'La partida ya había empezado. ¡Recibirás tu carta en la próxima partida!',
      voteResultEyebrow: (round) => `Resultado de Votación · Ronda ${round}`,
      eliminatedWasCivilianTitle: (name) => `${name} salió — ¡era Civil!`,
      nobodyEliminatedTitle: '¡Nadie fue eliminado!',
      voteCountLabel: (n) => `Conteo de Votos (${n})`,
      voteNobody: 'Votar por Nadie',
      voteNobodySub: 'Omitir eliminación en esta ronda',
      votesUnit: (n) => `${n} ${n === 1 ? 'voto' : 'votos'}`,
      outCivilianTag: '(Salió · Civil)',
      twoPlayersWarning:
        'Solo quedan 2 jugadores activos. ¡El juego sigue hasta que el Infiltrado arriesgue el lugar secreto!',
      continueGameBtn: (round, timer) => `Continuar Juego · Ronda ${round} (${timer})`,
      waitingHostContinue: 'Esperando a que el anfitrión inicie la siguiente ronda...',
      votingRoundTitle: 'Ronda de Votación',
      accuseInfiltratorTitle: 'Acusar Infiltrado',
      votesRegistered: (cast, active) =>
        `${cast} de ${active} ${cast === 1 ? 'voto registrado' : 'votos registrados'}.`,
      votingRuleBannerBefore: 'Un jugador solo sale si es el ',
      votingRuleBannerMostVoted: 'único más votado',
      votingRuleBannerMid: '. Si la mayoría vota por ',
      votingRuleBannerNobody: 'Nadie',
      votingRuleBannerAfter: ' (o hay empate), ¡nadie sale y el juego continúa!',
      eliminatedCantVote: 'Fuiste eliminado y ya no participas en esta votación.',
      eliminatedCivilianBadge: 'Eliminado · Civil',
      tallyVotesBtn: 'Contar Votos',
      lobbyBtn: 'Lobby',
    },
    local: {
      back: 'Volver',
      badge: 'Dossiê Oculto · 1 Celular',
      title: 'Pasa el Celular',
      subtitle:
        'Jueguen en persona con un solo teléfono. Al acabarse el tiempo se abre votación — el juego solo termina cuando el Infiltrado descubre el lugar o es eliminado.',
      playersTitle: (n) => `Jugadores (${n}/10)`,
      minPlayers: 'Mínimo 3',
      defaultPlayer: (n) => `Jugador ${n}`,
      addPlayerPlaceholder: 'Nombre del nuevo jugador...',
      add: 'Agregar',
      removeAria: (name) => `Eliminar a ${name}`,
      timerTitle: 'Temporizador por Ronda',
      activeScenarios: (active, total) => `Escenarios Activos (${active} de ${total})`,
      startDealBtn: 'Sortear Roles y Pasar el Celular',
      agentProgress: (curr, total) => `Agente ${curr} de ${total}`,
      cancel: 'Cancelar',
      secretCardOf: 'Carta secreta de',
      passPhoneTo: 'Pasa el celular a',
      sealedCard: 'Carta Sellada',
      onlyPlayerCanLook: (name) => `Solo ${name} puede mirar`,
      tapBelowToFlip: 'Toca abajo para voltear tu carta',
      imPlayerSeeCard: (name) => `Soy ${name} — Ver carta`,
      hideAndStartTimer: '¡Ocultar e iniciar el tiempo!',
      hideAndPassTo: (name) => `Ocultar y pasar a ${name}`,
      headerTag: (round) => `1 Celular · R${round}`,
      playersBtn: 'Jugadores',
      firstQuestioner: 'Pregunta primero:',
      activeCount: (active, elim) =>
        `${active} activos${elim > 0 ? ` · ${elim} ${elim === 1 ? 'eliminado' : 'eliminados'}` : ''}`,
      startVotingBtn: 'Iniciar Ronda de Votación',
      cancelGuessBtn: 'Cancelar apuesta del Infiltrado',
      infiltratorGuessBtn: 'El Infiltrado quiere arriesgar',
      votingHeaderTag: (round) => `1 Celular · Votación R${round}`,
      infiltratorGuessShort: 'Arriesgar lugar',
      timeUpVotingTitle: '¡Tiempo Agotado! Votación',
      votingRoundTitle: 'Ronda de Votación',
      votingDescBefore: 'Tienen ',
      votingDesc2Min: '2 minutos',
      votingDescMid1: ' para votar — quien no vote a tiempo vota por ',
      votingDescNobody: 'Nadie',
      votingDescMid2: ' automáticamente. ¡Solo sale el ',
      votingDescMostVoted: 'único más votado',
      votingDescAfter: '!',
      modeTable: 'Conteo en Mesa',
      modeSecret: 'Voto Secreto',
      registerVotesHint: 'Registra los votos de cada jugador activo:',
      votesProgress: (cast, max) => `${cast} / ${max} votos`,
      tallyBtn: 'Contar Votos',
      backToTimerBtn: 'Volver al Tiempo',
      secretVoteProgress: (curr, total) => `Voto Secreto · ${curr} de ${total}`,
      choiceOf: (name) => `Elección de ${name}`,
      passToVote: (name) => `Pasa el celular a ${name}`,
      imPlayerVoteNow: (name) => `Soy ${name} — Votar ahora`,
      dontEliminateSub: 'No eliminar a nadie en esta ronda',
      voteArrow: 'Votar →',
      tallyHeading: (n) => `Conteo (${n} ${n === 1 ? 'voto' : 'votos'})`,
      continueBtn: (round, timer) => `Continuar Juego · Ronda ${round} (${timer})`,
      matchEndedTag: 'Partida Terminada · 1 Celular',
      identityLabel: 'IDENTIDAD',
      newMatchSamePlayers: 'Nueva Partida (mismos jugadores)',
      editPlayers: 'Editar Jugadores',
    },
    outcomes: {
      noVotes: 'No se registraron votos. ¡Nadie fue eliminado y la partida continúa!',
      allVotedNobody: (n) =>
        `Todos votaron por Nadie (${n} ${n === 1 ? 'voto' : 'votos'}). ¡Nadie sale y el juego continúa!`,
      majorityNobody: (nobody, top, name) =>
        `La mayoría votó por Nadie (${nobody} vs ${top} para ${name}). ¡${name} no sale y el juego continúa!`,
      tieWithNobody: (nobody, name, top) =>
        `Empate entre Nadie (${nobody}) y ${name} (${top}). ¡Nadie fue eliminado y el juego continúa!`,
      tieBetweenPlayers: (name1, name2, votes) =>
        `Empate entre ${name1} y ${name2} (${votes} ${votes === 1 ? 'voto' : 'votos'} cada uno). ¡Nadie sale y el juego continúa!`,
      eliminatedSpy: (name, votes) =>
        `¡${name} fue el más votado (${votes} ${votes === 1 ? 'voto' : 'votos'}) y era el Infiltrado! ¡Ganan los Civiles!`,
      eliminatedCivilian: (name, votes) =>
        `${name} fue el más votado (${votes} ${votes === 1 ? 'voto' : 'votos'}) y quedó eliminado — ¡pero era un Civil inocente! El Infiltrado sigue libre.`,
      timeoutAutoNobody: (n) =>
        ` (${n} ${n === 1 ? 'voto sin registrar en 2 min fue para Nadie' : 'votos sin registrar en 2 min fueron para Nadie'}.)`,
      spyGuessedRight: (locName) => `¡El Infiltrado acertó el lugar secreto (${locName})!`,
      spyGuessedWrong: (guessedName, secretName) =>
        `El Infiltrado arriesgó "${guessedName}", pero el lugar secreto era "${secretName}".`,
    },
  },
};

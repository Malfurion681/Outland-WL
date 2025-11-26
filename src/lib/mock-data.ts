
import type { ServerStatus, CommunityPost, RuleCategory, WhitelistApplication, Organization, OrganizationPost, Comment, UpdateCategory, MusicCategory, IntranetPost, ShopCategory, ShopSubCategory, ShopItem, MainRuleCategory } from './types';

export const serverStatus: ServerStatus = {
  online: true,
  players: 87,
  maxPlayers: 128,
};

const sampleComments: Comment[] = [
    {
        id: 1,
        author: 'Johnny_Ringo',
        avatarId: 'avatar-2',
        timestamp: 'Il y a 2 heures',
        content: 'Super initiative ! J\'y serai.',
        role: 'user',
        replies: [
            {
                id: 2,
                author: 'Admin_Dev',
                avatarId: 'avatar-1',
                timestamp: 'Il y a 1 heure',
                content: 'Merci ! On a hâte de vous voir.',
                role: 'Super Admin',
            }
        ]
    },
    {
        id: 3,
        author: 'Axel_Bones',
        avatarId: 'avatar-3',
        timestamp: 'Il y a 30 minutes',
        content: 'Est-ce que les modifications seront en promotion ?',
        role: 'user',
    }
];

export const communityPosts: CommunityPost[] = [
  {
    id: 1,
    title: 'Nouveaux Véhicules Importés - Mise à Jour du Tuner Shop !',
    author: 'Admin_Dev',
    avatarId: 'avatar-1',
    timestamp: 'Il y a 2 heures',
    content: 'Nous venons d\'ajouter 10 nouveaux véhicules customisés au tuner shop. Préparez-vous à brûler de la gomme avec les derniers imports. La liste complète et les prix sont disponibles sur les forums. Vos retours sont les bienvenus !',
    votes: 128,
    comments: sampleComments,
    role: 'Super Admin',
  },
  {
    id: 2,
    title: 'Proposition : Événements Communautaires Mensuels',
    author: 'Johnny_Ringo',
    avatarId: 'avatar-2',
    timestamp: 'Il y a 1 jour',
    content: 'Je pense que ce serait génial d\'avoir des événements communautaires organisés, comme un salon de l\'auto, un tournoi de courses de rue, ou même une chasse au trésor à travers Los Santos. Qu\'en pensez-vous ?',
    votes: 75,
    comments: [],
    role: 'user',
  },
  {
    id: 3,
    title: 'Recherche de membres pour un nouveau MC',
    author: 'Axel_Bones',
    avatarId: 'avatar-3',
    timestamp: 'Il y a 3 jours',
    content: 'Je lance un nouveau club de motards, "The Iron Serpents". Nous recherchons des frères loyaux qui apprécient la liberté et le respect. Nous ne cherchons pas à semer le chaos, mais nous savons comment gérer nos affaires. Envoyez-moi un message si vous êtes intéressé.',
    votes: 42,
    comments: [],
    role: 'user',
  },
];

export const serverRules: MainRuleCategory[] = [
    {
        id: 'base-rp',
        title: 'BASE DU RP',
        categories: [
             {
                id: 'global',
                title: 'Règlement global',
                rules: [
                  {
                    title: '⛔ COMPORTEMENT INNAPROPRIE SUR LE SERVEUR',
                    description: 'Sont interdits dans l\'ensemble :',
                  },
                  {
                    title: 'Propos Haineux',
                    description: 'Les propos racistes, xénophobes, homophobes, ou tout autre propos haineux sont strictement interdits, portant atteinte à la communauté et à l\'éthique du serveur.\n\nIl est crucial de souligner que l\'utilisation des termes dénigrants tels que le "p-word" ou le "n-word" est absolument inacceptable et ne doit en aucun cas être proférée.',
                  },
                  {
                    title: 'RP Sexe',
                    description: 'Le RP sexe est interdit sans exception, indépendamment des raisons ou de l\'âge des joueurs, afin de maintenir un environnement de jeu approprié.',
                  },
                  {
                    title: 'Contenu Inapproprié',
                    description: 'Toute image IRL à caractère religieux, sexuel, homophobe, ou haineux est interdite pour créer une expérience de jeu respectueuse. (jeu modifié)',
                  },
                  {
                    title: 'Publicités',
                    description: 'Toutes formes de publicité sont strictement interdites sur le serveur.',
                  },
                  {
                    title: 'Vocal Extérieur',
                    description: 'L\'utilisation de vocal extérieur à FiveM pendant le jeu, même si d\'autres ne sont pas connectés, est interdite.',
                  },
                  {
                    title: 'Streamhack',
                    description: 'Le streamhack, être sur un stream en jeu, est interdit et peut entraîner des sanctions.',
                  },
                  {
                    title: 'Dialecte HRP',
                    description: 'L\'utilisation de dialecte HRP pendant le RP est interdite. Restez dans le cadre de votre personnage et de l\'univers RP.',
                  },
                  {
                    title: 'Port du Masque/Casque',
                    description: 'En ville, le port du masque ou du casque est autorisé par le staff. Cependant, la police peut vous arrêter si vous portez un masque dans un lieu public (sauf si vous êtes à moto, dans ce cas elle ne peut rien dire).',
                  },
                  {
                    title: 'Vente/Achat d\'Argent Réel',
                    description: 'La vente ou l\'achat de biens en échange d\'argent réel est strictement interdit.',
                  },
                  {
                    title: 'L\'utilisation de Bugs/Glitches',
                    description: 'L\'utilisation de bugs ou glitches dans le RP est interdite, incluant l\'utilisation d\'animations pour sortir de cellules ou le "use bug" pour avantager votre RP.',
                  },
                  {
                    title: 'Viol',
                    description: 'L\'usage du terme "viol" est totalement interdit (‘je te viole, tu t’es fais violé’).',
                  },
                  {
                    title: 'Nom / Prénom RP',
                    description: 'Tous les noms de personnages utilisés doivent être appropriés, respectueux et cohérents. Les noms troll également \'\'Jean Naimare\'\' ect... sont interdits. Tout nom comportant une référence à l\'histoire de terrorisme, à l\'homophobie, ou au racisme est passible d\'un ban permanent.',
                  },
                  {
                    title: 'Manque de respect à l\'égard des femmes',
                    description: 'Les commentaires désobligeants envers les femmes, particulièrement lorsqu\'ils visent à rabaisser la personne en raison de son genre, sont inappropriés. Les insultes, le cas échéant, doivent être intégrées dans le cadre du RP et ne doivent pas être motivées uniquement par le fait qu\'il s\'agit d\'une femme. En d\'autres termes, toute forme d\'insulte doit être justifiée par des éléments liés à la scène plutôt que par le genre de la personne impliquée.',
                  },
                  {
                    title: 'Arrogance/manque de respect en interadmin',
                    description: 'Le manque de respect ou l\'arrogance envers le personnel, que ce soit en report, en ticket, en interadmin ou en BDA, n\'a pas lieu d\'être. Les membres de l\'équipe de modération sont des bénévoles qui s\'efforcent quotidiennement de fournir leur meilleur soutien. Si vous trouvez une décision injuste, vous avez la possibilité de déposer une plainte, indépendamment du rang du staff concerné.',
                  },
                  {
                    title: 'Modificateur de voix',
                    description: 'L\'utilisation d\'un modificateur de voix est totalement interdite en toutes circonstances. Toute tentative d\'utiliser un modificateur de voix entraînera un avertissement immédiat et pourra mener à un bannissement .',
                  },
                ],
              },
              {
                id: 'rp-notions',
                title: '🎈 APPRENDRE LES NOTIONS DU RP IMPORTANTES',
                rules: [
                    {
                        title: 'PowerGaming',
                        description: 'Faire des actions qui ne seraient pas réalisables dans la vraie vie, comme sauter d\'un immeuble et s\'en sortir indemne ou conduire une voiture de sport sur une route de terre.',
                    },
                    {
                        title: 'Mass RP',
                        description: 'Reconnaître que la ville est peuplée d\'autres personnes, donc tout ce que vous faites peut être vu par n\'importe qui à tout moment, même si vous ne voyez pas d\'autres joueurs EMS, par exemple, cela ne signifie pas que vous pouvez vous balader librement dans l\'hôpital.',
                    },
                    {
                        title: 'Freekill',
                        description: 'Tuer un joueur sans raison valable est strictement interdit. Les insultes ou les disputes ne justifient pas un tel acte.',
                    },
                    {
                        title: 'Metagaming',
                        description: 'Utiliser des informations obtenues en dehors du jeu (Discord, amis, stream) pour influencer votre jeu en cours.',
                    },
                    {
                        title: 'Carkill',
                        description: 'Tuer ou blesser intentionnellement un joueur en utilisant un véhicule de manière inappropriée.',
                    },
                    {
                        title: 'NoFear',
                        description: 'Ne pas montrer de peur ou de réaction appropriée dans une situation où la peur serait normale, comme se faire menacer par une arme.',
                    },
                    {
                        title: 'PainRP',
                        description: 'Exprimer les émotions de votre personnage en réponse à des situations difficiles, comme un accident de voiture, en utilisant des émotes appropriées.',
                    },
                    {
                        title: 'Cohérence RP',
                        description: 'Incarner pleinement votre personnage en respectant sa biographie et son histoire, y compris le choix de noms appropriés.',
                    },
                    {
                        title: 'Raccourci RP',
                        description: 'Éviter de faire des suppositions hâtives basées sur des apparences ou des stéréotypes.',
                    },
                    {
                        title: 'Force RP',
                        description: 'Ne pas forcer d\'autres joueurs à participer à un RP spécifique pendant une période prolongée, surtout si cela les met mal à l\'aise.',
                    },
                    {
                        title: 'Copbait',
                        description: 'Éviter de provoquer les forces de l\'ordre de manière inappropriée dans le but de déclencher une course-poursuite.',
                    },
                    {
                        title: 'SexRP',
                        description: 'Il est strictement interdit de reproduire ou d’effectuer toute action à caractère sexuel en jeu.',
                    },
                ]
              },
              {
                id: 'public-services',
                title: '🤝 RELATIONS AVEC LES SERVICES PUBLICS',
                rules: [
                  {
                    title: '🛡️ Respect des Services Publics',
                    description: 'Déconnexion lors d\'une scène avec les services publics : Il est interdit de se déconnecter lors d\'une scène impliquant les services publics. Cela permet de maintenir l\'intégrité du jeu.',
                  },
                  {
                    title: 'Discord des services publics',
                    description: 'Tous les serveurs Discord des services publics doivent être sous la propriété du fondateur du serveur pour assurer la coordination et la gestion appropriées.',
                  },
                  {
                    title: '💊 Relations avec les EMS (Emergency Medical Services)',
                    description: 'Respect envers les EMS : Il est strictement interdit de braquer un EMS en service. Les EMS sont des civils non armés et ne doivent pas être la cible d\'actes criminels.',
                  },
                  {
                    title: 'Liaisons entre EMS et joueurs illégaux',
                    description: 'Les EMS ne doivent pas entretenir des liens étroits avec des joueurs illégaux, sauf accord explicite du staff, pour éviter les conflits d\'intérêts ou la partialité.',
                  },
                  {
                    title: 'Etat de santé',
                    description: 'Il est interdit de mentir au sujet de votre état de santé. Lorsque vous êtes blessé ou malade, vous devez vous rendre à l\'hôpital et accepter les conséquences RP de votre état de santé.',
                  },
                  {
                    title: 'Respect du MassRP à l\'hôpital',
                    description: 'Vous devez respecter le MassRP (RolePlay de masse) à l\'hôpital en vous garant correctement et en respectant les autres joueurs présents.',
                  },
                  {
                    title: '🚔 Relations avec la Police',
                    description: 'Respect envers la police : Le Fear (respect) envers la police doit être maintenu en toutes circonstances.',
                  },
                  {
                    title: 'Interdictions lors d\'interactions avec la police',
                    description: 'Il est interdit de faire du "copbait," de perturber les courses poursuites, de détruire vos biens ou de retourner dans votre quartier pendant une course poursuite.',
                  },
                  {
                    title: 'Autres règles concernant la police',
                    description: 'Lorsque la police arrive sur une scène illégale, la meilleure réaction est de fuir. Le sabotage des pneus des véhicules de police (plan pneus) est strictement interdit (autorisé à partir de 10 minutes de course poursuite). Enfin, si quelqu\'un est arrêté par la police, il est impossible de prendre en otage d\'autres personnes pour négocier sa libération.',
                  },
                  {
                    title: 'Porter plainte',
                    description: 'Il est interdit de porter plainte quand on fait partie d\'un groupe officiel sauf sur un agent de l\'état .',
                  },
                  {
                    title: '➤ Sanctions pour tirs sur agents de l\'État',
                    description: 'Si un individu ouvre le feu sur un agent de l’État (sans le tuer), il écope de 24h de bracelet électronique RP.\nEn cas de tentative de meurtre avérée sur un agent (ex : plusieurs tirs visant à tuer), la sanction est de 48h de bracelet électronique RP.',
                  },
                  {
                    title: '🚨 Prise d\'otage de Policiers',
                    description: 'Conditions pour braquer un policier : Il est interdit de braquer un policier en service, sauf dans certaines situations spécifiques : Sécurisation des leads, Attaques de convois de fonds, En cas de "No Fear" d\'une patrouille, Evènement, Sécurisation d\'une arme lourde. La prise d\'otage d\'un agent de police est autorisée en dernier recours, lorsque toutes les autres options ont été épuisées. Il est important de noter que les prises d\'otages d\'agents de police ne doivent pas être utilisées dans les scènes suivantes : ATM, LTD, Cambriolage, Fleeca, etc.',
                  },
                  {
                    title: '💥 Relations avec le Gouvernement',
                    description: 'Il est strictly interdit de braquer un membre du gouvernement (sauf Marshall), car ils sont des représentants de l\'autorité en jeu. De plus, toute attaque contre les membres du gouvernement nécessite une approbation préalable du staff.',
                  },
                  {
                    title: '🏛️ Relations avec les Entreprises',
                    description: 'Il est strictly interdit de braquer sur les lieux des entreprises, considérés comme des zones de sécurité. Le braquage d\'un magasin LTD occupé par un joueur en tant qu\'employé est également interdit, tout comme prendre en otage des employés d\'une entreprise pendant leur service. Enfin, il est interdit de braquer en étant en service.',
                  },
                ],
              },
              {
                id: 'hostage-heist',
                title: '💥 REGLES PRISE D\'OTAGE / RENDEZ VOUS',
                rules: [
                  {
                    title: '🔐 Conditions pour prendre en otage',
                    description: 'Conflit RP et/ou scène de braquage. Soyez attentif aux zones de MassRP et modérez vos actions. Ne braquez pas dans les zones safes. Respectez le règlement global. Vous devez fournir à l\'otage de la nourriture et de l\'eau s\'il en a besoin.',
                  },
                  {
                    title: '💰 Rançon',
                    description: 'Interdit aux demandes de rançon sur un agent de police (Ticket Staff autorisé pour le faire). Autorisation de voler les chaînes, des lunettes, habits en tout genre pour flex face aux faits de gagner, etc. (sans abus).',
                  },
                  {
                    title: '🔪 Pour braquer quelqu’un',
                    description: 'Il vous faudra avoir de réelles raisons RP (vous ne pouvez pas le braquer sans raison, et vous ne pouvez pas forcer quelqu’un à retirer de l’argent ou autre…) (sauf racket à vue de 50% de la drogue).',
                  },
                  {
                    title: '⛔ Est interdit',
                    description: 'Loot d\'armes sur un joueur : Il est interdit de looter une arme sur un joueur sauf si le joueur fait un nofear vous avez le droit de tout prendre (sauf téléphone et outcoin).\nLoot du téléphone : Vous pouvez prendre le téléphone d\'un joueur, mais vous devez le lui rendre par la suite. Il est interdit de supprimer les contacts, bien que vous puissiez supprimer les informations vous concernant si vous avez été pris en photo.\nFreeloot : Le freeloot, c\'est-à-dire racketter un joueur au hasard juste pour son argent ou ses objets, est strictly interdit. Le racket est autorisé uniquement pour voler 50 % de la drogue d\'un joueur).\nBraquage pour forcer un retrait d\'argent : Il est interdit de braquer un joueur pour le forcer à retirer de l\'argent de sa banque.\nLoot interdit sur certains points : Le looting, le vol et le braquage sont interdits sur les points suivants : pêche illégale, GoFast, vente d\'objets illégaux, zones safes. De plus, il est interdit de voler le contenu des véhicules de farm.\nRush otages : Il est interdit de précipiter une prise d\'otages.\nPrise de faux otages : Il est interdit de prendre de faux otages.\nAbus des demandes de rançon : Il est interdit d\'abuser des demandes de rançon.\n"Il est interdit de tuer un otage s’il a joué correctement sa scène et respecté le fear RP. Vous avez le droit de le tuer uniquement si la police ne répond pas à vos demandes ou si l’otage ne respecte pas le fear RP"',
                  },
                  {
                    title: '🧷 Points Illégaux',
                    description: 'Si vous êtes en train de récolter de la drogue, de fabriquer des pochons, ou de blanchir de l\'argent, les membres de groupes officiels rivaux ont le droit de récupérer tout ce qui est lié à votre activité.',
                  },
                  {
                    title: '👥 Braquage Service public | Entreprise',
                    description: 'Braquage d\'EMS en service : Il est interdit de braquer un EMS en service.\nBraquage d\'un agent des forces de l\'ordre : Il est généralement interdit de braquer un agent des forces de l\'ordre, sauf dans certaines conditions spécifiques.\nBraquage membre du Gouvernement : Il est strictly interdit de braquer un membre du gouvernement.\nFaux appels : Il est interdit de faire de faux appels dans le but de braquer un employé en service ou de l\'appeler pour le braquer ensuite.\nLieu d\'entreprise : Il est strictly interdit de braquer sur un point d\'entreprise (qu\'il s\'agisse d\'un point de farm, de vente, ect...)',
                  },
                  {
                    title: '🔍 Règles autres (rendez vous, groupes officiels)',
                    description: 'Organisation de rendez-vous illégaux : Il est interdit d\'organiser des rendez-vous illégaux dans des instances.\nTir lors de la prise d\'otages : Il est interdit de tirer lorsque le groupe adverse a des otages.\nTentative de prise d\'otages : Il est interdit de tenter de prendre des otages alors que le groupe adverse en a déjà.',
                  },
                  {
                    title: '⚰️ Mort RP pour un Otage',
                    description: 'Un otage peut subir une mort RP s\'il ne montre pas de peur lors de la prise d\'otages ou si son groupe ne se présente pas à la négociation. Non-respect du "Fear Otage" : Il est interdit de ne pas respecter le "Fear Otage".',
                  },
                  {
                    title: '🔫 Autorisation de Tirer sur Rendez-Vous',
                    description: 'Autorisé sous certaines conditions, si le groupe ayant les otages décide de tirer.',
                  },
                  {
                    title: 'Plan Pneu en Cas de "No-Fear"',
                    description: 'Les tirs sur les pneus sont autorisés après 10 minutes de poursuite. Une fois 2 pneus crevés, le véhicule doit être immobilisé.',
                  },
                  {
                    title: 'Prison Fédérale',
                    description: 'À partir de 5 tentatives de meurtre sur des agents de l\'État, le personnage est automatiquement envoyé en FÉDÉRALE (La Fede), impliquant un wipe complet du personnage.',
                  },
                ],
              },
              {
                id: 'scam-theft',
                title: '🎭 ARNAQUE / VOL / prêt d\'arme.',
                rules: [
                  {
                    title: 'Arnaques',
                    description: 'Toute forme d\'arnaque, y compris les fausses ventes d\'armes, de biens immobiliers, de drogues, ou d\'autres biens, est contraire aux règles du serveur. Les transactions de véhicules entre joueurs seront prises en compte seulement si l\'acheteur n\'a pas eu la possibilité de se renseigner au préalable. Si vous prêtez une arme, un coffre, etc., et que le joueur ne vous le rend pas, cela n\'est pas compté comme une arnaque.',
                  },
                  {
                    title: 'Vol Véhicule | Contenu',
                    description: 'Vol en zone safe / entreprise : Le vol en zone safe et le pillage de cargaison d\'entreprise sont formellement interdits.\nVol de véhicule de police / EMS : Il est strictly interdit de voler les véhicules appartenant à la police et aux EMS.\nVol de véhicule des service public : Il est strictly interdit de voler les véhicules appartenant aux services publics.\nConcernant le vol du contenu, aucune restriction n\'est imposée en termes de limite d\'objets.',
                  },
                  {
                    title: 'Prêt d\'arme / Item',
                    description: 'Le prêt d\'armes entre joueurs est géré en RP. Si un joueur abuse de votre confiance, le staff ne pourra pas intervenir. Exceptions : Le vol dans un groupe (PF officielle, gang, orga) est interdit. Il est interdit de transformer cette pratique en business. Il est interdit d\'utiliser un MUSQUET pour tirer sur un joueur.',
                  },
                ],
              },
              {
                id: 'refunds',
                title: '💸 REMBOURSEMENT / CONDITIONS',
                rules: [
                  {
                    title: '⛔ Nous ne remboursons pas :',
                    description: 'Erreurs de vente/achat de véhicules d\'occasion, Erreurs de virement, Pertes de biens illégaux lors d\'un coma, Erreur d\'unité X, Déconnexions et crashs (sauf preuves), Pertes de biens lors d\'un reboot, Pertes de locations immobilières, Achats en boutique (sauf carte bancaire, 14 jours de délai), Vols et trahisons, Disparition de véhicules de location sans preuves, Vols dans les coffres de véhicules, Items jetés. Les joueurs qui tirent sur quelqu\'un qui commet une erreur de règlement ne sont pas éligibles à un remboursement. Vente occasion : items supprimés pour éviter tout transfert. Le serveur Outland se réserve le droit de ne pas prendre en compte une demande de remboursement en fonction de la situation.',
                  },
                ],
              },
              {
                id: 'safe-zone',
                title: '🔰 COMPORTEMENT ZONE SAFE',
                rules: [
                  {
                    title: 'Comportement en Zone Safe',
                    description: 'Les zones safes sont des endroits pour empêcher les comportements troll et abus de la part des joueurs. Voici quelques règles importantes concernant les zones de mass RP :',
                  },
                  {
                    title: 'Activités Interdites',
                    description: 'Dans les zones de massRP, il est strictement interdit de kidnapper d\'autres joueurs, de braquer, de voler des véhicules, de se battre (même à des fins ludiques), ou de commettre d\'autres actions illégales.',
                  },
                  {
                    title: 'Camping Volontaire Interdit',
                    description: 'Il est également interdit de se réfugier délibérément dans une zone de mass RP si vous êtes en cours de poursuite ou si vous essayez d\'éviter une situation tendue. Les zones safes ne doivent pas être utilisées comme des refuges pour échapper à une scène.',
                  },
                  {
                    title: '🗺️ Liste des zones de mass RP valables',
                    description: 'Toutes les zones avec écris ZONE SAFE sont des zones de mass RP prévus par le script du serveur.',
                  },
                ],
              },
              {
                id: 'wipe-reset',
                title: '✈️ WIPE / RESET PERSONNAGE',
                rules: [
                  {
                    title: '✈️ Wipe',
                    description: 'Le wipe signifie une réinitialisation totale du personnage, nécessitant une création de personnage pour une nouvelle histoire.',
                  },
                  {
                    title: '🥀 Mort RP',
                    description: 'Une MortRP peut conduire au wipe, validée selon plusieurs critères (dossier de MortRP, no fear, abus de fusillade/blessures, expulsion par le chef d\'organisation).',
                  },
                  {
                    title: '🎁 Achats Boutiques',
                    description: 'Les biens achetés ne sont pas conservés après un wipe. (A part les véhicules et biens immobilier imports > Véhicule qui ne sont pas dans GTA de base ou MLO de biens immobilier)',
                  },
                  {
                    title: '⛔ Interdictions de Wipe',
                    description: 'Transfert de Biens : Interdit de transférer véhicules, armes, argent, propriétés, ou autres biens à un autre joueur.\nEn cas de compte en négatif (sauf conditions staff, à voir en ticket).\nPendant des procédures judiciaires en cours.\nPour passer du légal à l\'illégal sans wipe, sauf pour certains métiers, il faut ne pas être connu des services du FIB et ne pas avoir de casier judiciaire ou de plaintes avérées.',
                  },
                  {
                    title: '👑Conséquences pour Anciens Membres des Services Publics',
                    description: 'Anciens membres des services publics s\'engageant dans des actions illégales peuvent subir un wipe et des sanctions sévères.',
                  },
                  {
                    title: '💥 Obligation de wipe pour les Groupes officiels',
                    description: 'Obligations pour les membres de groupe: wipe avant de rejoindre / quitter un groupe officiel. Un wipe projet implique le wipe de l\'ensemble des membres du groupe.',
                  },
                ],
              },
              {
                id: 'publication',
                title: '🐥 Publication',
                rules: [
                  {
                    title: '⛔ Interdictions de Publication',
                    description: 'Sur le téléphone les réseaux sociaux utilisé à bon escient ! Interdiction de proposer ou rechercher : emplacements illégaux, armes, recrutements pour groupes illégaux, blanchisseurs, drogue, tout bien illégal. Les insinuations à la vente de biens illégaux sont également interdites. Ventes de "nudes" RP strictement interdites.',
                  },
                  {
                    title: '⛔ Interdictions Générales',
                    description: 'L\'harcèlement envers d\'autres joueurs est strictement interdit. Diffusion d\'images explicites, nudité, ou contenus sensibles est contraire aux règles.',
                  },
                  {
                    title: '✨Règles Supplémentaires',
                    description: 'Usurpation d\'identité est strictement interdite. Attaquer/braquer des joueurs effectuant des transactions de bien illégal sur Twitter est interdit. Les sanctions, tant RP que HRP, sont gérées par la modération du serveur.',
                  },
                ],
              },
              {
                id: 'coma-disconnect',
                title: '🔌 COMA / DECONNEXION',
                rules: [
                  {
                    title: '🚨Restrictions en Coma',
                    description: 'Impossible de parler pendant le coma (via le micro). La mémoire des événements survenus dans les 15 minutes précédant un coma n’est pas conservée. Aucune vengeance n’est autorisée après un coma faisant suite à une dispute, sauf si votre personnage dispose d’un moyen cohérent de se souvenir des événements.',
                  },
                  {
                    title: '⛔ Interdictions en Coma',
                    description: 'Trash Corps : Insulter un joueur coma est strictement interdit.\nDéplacement du Corps : Il est également interdit de déplacer le corps d’un joueur décédé, sauf si vous le déplacez dans un rayon de 10 mètres autour de la zone du coma, dans le but de le dissimuler avant l’arrivée de la police. Il est strictement interdit de déplacer un corps, sauf dans l\'intérêt du joueur concerné, dans le but de lui permettre de recevoir des soins ou échapper a la police.',
                  },
                  {
                    title: '🔌 Déconnexion en Coma',
                    description: 'Déconnexion volontaire ou involontaire en coma entraîne la perte de toutes les armes de l\'inventaire, sans remboursement. En cas de crash, une preuve vidéo est nécessaire pour envisager un remboursement des armes perdues.',
                  },
                  {
                    title: '🔌 Interruption de scène',
                    description: 'Déconnexions volontaires / ou involontaire en scène (police, braquage, etc.) sont strictement interdites. Reconnexion rapide recommandée; en cas d\'impossibilité, ouvrir un ticket au staff. (sous peine de sanction). Après avoir pris part à une scène, veuillez attendre que tout est fini avant de vous déconnecter, afin de ne pas entraver le déroulement éventuel d\'une scène.',
                  },
                ],
              },
              {
                id: 'game-modification',
                title: '💻 MODIFICATION DU JEU',
                rules: [
                  {
                    title: '1. Effets Visuels',
                    description: 'Tracer Effects : Interdit - effets de traçage modifiant la visibilité des tirs.\nKill Effects : Interdits - effets visuels spéciaux lorsqu\'un joueur est tué.\nHit Effects : Interdits - effets visuels lors de toucher un adversaire.\nNo bush , No sky , No water, No bâtiments : Interdits.',
                  },
                  {
                    title: '2. Interface Utilisateur',
                    description: 'Crosshairs : Interdit - modifications de l\'interface utilisateur, y compris les réticules de visée.\nSuppression d\'Éléments du Jeu : Interdite - toute modification visant à supprimer des éléments du jeu (décors, portes, eau, buissons, etc.).\nLogiciels Tiers : Interdits sauf Reshade - l\'utilisation de tout autre logiciel tiers sur le jeu est proscrite.',
                  },
                  {
                    title: '3. Autres Interdictions',
                    description: 'FOV Modifier : Interdit - modification du champ de vision.\nFichiers RPF : Interdits - modification de fichiers du jeu.\nL\'objectif de ces règles est de maintenir une expérience de jeu équitable et réaliste. L\'utilisation de ces modifications peut conférer des avantages injustes et entraîner des sanctions en cas de non-respect.',
                  },
                ],
              },
        ]
    },
    {
        id: 'a-savoir',
        title: 'À Savoir',
        categories: [
          {
            id: 'real-estate',
            title: '🏡 REGLEMENT IMMOBILIERS',
            rules: [
              {
                title: '🏠 Placement des propriétés',
                description: 'Il est interdit de placer une nouvelle propriété à proximité d\'une entrée existante, même si l\'agencement le permet naturellement (ex. : copropriété, maison mitoyenne, plusieurs portes d\'entrée). Pour de telles situations, demandez l\'accord préalable dans #| demande staff. Il est strictement interdit de placer des propriétés dans des emplacements incohérents, comme les portes de locaux électriques.'
              },
              {
                title: 'Motel / Caravane',
                description: 'L\'intérieur "Motel" est réservé aux motels.\nL\'intérieur "Caravane" est réservé aux caravanes.'
              },
              {
                title: 'Garage',
                description: 'Les garages doivent être placés uniquement devant les portes de garage.\nLes garages de 20 / 25 places doivent être situés dans des tours ou dans des villas.'
              },
              {
                title: 'Maison garage',
                description: 'Il est interdit de vendre le garage d\'une maison sans vendre l\'habitation elle-même. De même, il est interdit de louer le garage sans louer l\'habitation.\nChaque maison doit comporter l\'intérieur de l\'habitation sur la porte principale et au moins 1 garage. Si la maison possède plusieurs garages, un seul intérieur de maison est autorisé.'
              },
              {
                title: '⛔ Il est interdit - Agent immobilier',
                description: 'De partager les informations des joueurs sur leurs propriétés à d\'autres joueurs.\nDe participer à des activités illégales, ce qui inclut être membre d\'un groupe illégal et participer à des activités illégales telles que la pêche illégale, les go fast, les braquages de supérettes, etc.\nDe placer une propriété sur les yachts.\nDe placer un motel ou des caravanes sur une maison ou tout autre emplacement inapproprié.\nDe placer un garage sur une place de parking ou autre emplacement incorrect.\nD\'avoir des entrepôts ou des bureaux à l\'arrière de vos maisons.\nCamper sur des habitations afin de se l\'approprier sera sanctionné d\'un licenciement.'
              },
              {
                title: '✨ Côté joueur',
                description: 'Après 3 mois d\'inactivité sur le serveur, vos maisons seront automatiquement supprimées sans possibilité de remboursement.\nEn cas de bannissement : si vous cessez de louer votre propriété pendant cette période, aucun remboursement ne sera effectué, même pour vos colocataires et locataires.\nEn cas de non renouvellement de la propriété : aucun remboursement ne sera effectué, même pour vos colocataires et locataires.\nEn cas d\'erreur de votre part après avoir validé l\'intérieur de votre propriété, aucun remboursement ne sera établi, c\'est de votre responsabilité de vérifier avant de payer.'
              }
            ]
          },
          {
            id: 'streamer-rules',
            title: '🎬 REGLEMENT STREAMEUR',
            rules: [
              {
                title: '⛔ Il est interdit',
                description: 'De trashtalk\nDe prendre les informations de son chat\nDe streamer les réunions communautaires (interadmin, besoin d\'aide, ect...)\nDe mentionner le nom d\'un joueur ou d\'un streamer sans son accord'
              }
            ]
          },
          {
            id: 'coupon-rules',
            title: '🔖 REGLEMENT COUPONS',
            rules: [
              {
                title: 'Interdiction de loot ❌',
                description: ''
              },
              {
                title: 'Possibilité de les vendre ✅',
                description: ''
              }
            ]
          },
          {
            id: 'aerial-rules',
            title: '✈️ REGLEMENT AERIEN',
            rules: [
              {
                title: '🎈 Il est important de respecter un certains nombres de règles',
                description: 'Voler au minimum à 300m du sol sauf pour atterrissage de l’appareil\nUne utilisation abusive des véhicules aériens peuvent mener à des sanctions : il faut rester cohérent et logique dans l\'utilisation de celui-ci.\nUn refuel de votre véhicule est nécessaire et approprié toutes les 30 minutes dans un lieu adéquat'
              },
              {
                title: '🛬 Atterissage',
                description: 'Pour les hélicos vous devez obligatoirement atterrir sur les héliport sous peine d’amende de la LSPD/BCSO (En cas d\'abus vous vous exposez à des sanctions)\nPour les avions vous devez obligatoirement atterrir à l\'aéroport  sous peine d’amende de la LSPD/BCSO (En cas d\'abus vous vous exposez à des sanctions)\nLe pilotage aérien doit être cohérent, vous ne pouvez pas vous posez en pleine ville ou dans des endroits incohérents.'
              },
              {
                title: '⛔ Il est interdit',
                description: 'De faire usage d\'un avion ou d\'un hélicoptère lors de scène police pour prendre la fuite (sauf avec accord du staff)\nDe faire usage d\'un avion ou d\'un hélicoptère lors de scènes illégales (transaction, fuite, prise d\'information ect...)\nIl est interdit de voler un avion ou un hélicoptère appartenant à Cayo Airlines\nDe survoler les bâtiments en ville, vous devez restez à 300m des bâtiments\nDe Run et d\'atterrir sur des points de runs en avions ou hélicoptère ( Question Cohérence )'
              }
            ]
          },
          {
            id: 'ticket-rules',
            title: '📃 REGLEMENT TICKET',
            rules: [
              {
                title: 'Il est important de respecter certaines conditions lorsque vous ouvrez un ticket auprès du Staff',
                description: 'Utilisez des formules de politesse\nN\'insultez pas les staffs\nRestez toujours dans le respect même si vous n\'êtes pas d\'accord avec l\'avis du staff\nNe pas ouvrir des tickets sans raison\nSi vous ne donnez pas de réponse au bout de 24h, le ticket se fermera\nSoyez clair et précis dans vos demandes'
              }
            ]
          }
        ]
    },
    {
        id: 'services-publics',
        title: 'Services Publics',
        categories: [
          {
            id: 'avocats',
            title: '⚖️ AVOCATS',
            rules: [
              {
                title: 'Les avocats :',
                description: 'Aujourd’hui, les avocats sur Outland, en tant que professionnels du droit, assument diverses missions et responsabilités pour représenter et conseiller leurs clients dans le système juridique. Voici quelques-unes de leurs principales missions :'
              },
              {
                title: 'Représentation légale',
                description: 'Les avocats sont chargés de représenter leurs clients devant les tribunaux et autres instances juridiques. Ils plaident en faveur de leurs clients lors de procès, audiences et négociations, présentant des arguments juridiques pour soutenir leur cause.'
              },
              {
                title: 'Conseil juridique',
                description: 'Les avocats fournissent des conseils juridiques à leurs clients concernant leurs droits et obligations. Ils analysent les situations légales complexes, expliquent les options disponibles et aident les clients à prendre des décisions éclairées.'
              },
              {
                title: 'Recherche et analyse',
                description: 'Les avocats effectuent des recherches approfondies sur les lois, les précédents juridiques et les réglementations applicables à chaque cas. Ils utilisent ces informations pour élaborer des stratégies légales solides et argumenter en faveur de leurs clients.'
              },
              {
                title: 'Rédaction de documents juridiques',
                description: 'Les avocats rédigent une variété de documents juridiques, tels que des contrats, des testaments, des accords de règlement, des actes de procédure et des motions. Ces documents formalisent les accords et les actions juridiques.'
              },
              {
                title: 'Négociation',
                description: 'Les avocats négocient au nom de leurs clients pour parvenir à des accords à l\'amiable, des règlements ou des compromis. Ils utilisent leurs compétences en communication et en négociation pour obtenir les meilleurs résultats possibles.'
              },
              {
                title: 'Représentation dans les transactions',
                description: 'Les avocats participent à des transactions commerciales, immobilières, familiales et autres. Ils s\'assurent que les transactions sont conformes aux lois et protègent les intérêts de leurs clients.'
              },
              {
                title: 'Évaluation des preuves',
                description: 'Les avocats examinent les preuves disponibles pour déterminer leur admissibilité et leur pertinence dans un procès. Ils conseillent leurs clients sur la manière de présenter efficacement leurs preuves.'
              },
              {
                title: 'Conformité aux lois et réglementations',
                description: 'Les avocats aident leurs clients à se conformer aux lois et aux réglementations en vigueur dans leur domaine d\'activité. Cela peut inclure des conseils sur la conformité fiscale, la propriété intellectuelle, les réglementations commerciales, etc.'
              },
              {
                title: 'Éducation juridique',
                description: 'Les avocats informent leurs clients sur leurs droits et responsabilités légaux. Ils les aident à comprendre les implications juridiques de leurs actions et décisions.'
              },
              {
                title: 'Médiation et résolution alternative des conflits',
                description: 'Les avocats peuvent également jouer un rôle de médiateur ou de facilitateur dans la résolution de conflits en dehors des tribunaux, aidant les parties à parvenir à un accord mutuellement acceptable.'
              },
              {
                title: 'La frontière avocats et illégal',
                description: 'La frontière entre les avocats et les activités illégales repose sur des principes éthiques et légaux fondamentaux. Les avocats sont des professionnels du droit qui sont censés respecter et faire respecter les lois et les règlements. Leur rôle principal consiste à représenter et à conseiller leurs clients dans le cadre légal pour obtenir des résultats conformes aux normes juridiques.\n\nCependant, il peut y avoir des situations où la frontière entre les activités légales et illégales peut sembler floue.\n\nVoici quelques points à considérer pour comprendre cette frontière :\n\nConflit d\'intérêts : Les avocats ont le devoir de ne pas participer à des activités qui pourraient compromettre leur indépendance ou créer un conflit d\'intérêts avec leurs obligations envers leurs clients.\n\nRespect des lois : Les avocats sont tenus de respecter les lois en vigueur et de ne pas participer à des activités qui enfreignent ces lois. S\'engager dans des activités illégales peut entraîner des sanctions disciplinaires et la perte de la licence d\'exercice.\n\nConfidentialité : Les avocats sont liés par le devoir de confidentialité envers leurs clients. S\'engager dans des activités illégales pourrait mettre en péril cette obligation de confidentialité.\n\nPromotion de la justice : Les avocats sont censés œuvrer pour la promotion de la justice et l\'intégrité du système judiciaire. S\'impliquer dans des activités illégales peut être contraire à cet objectif.\n\nRéputation : Les avocats doivent préserver leur réputation d\'intégrité et de légalité. Toute implication dans des activités illégales peut ternir cette réputation.\n\nEn résumé, la frontière entre les avocats et les activités illégales repose sur le respect des lois, de l\'éthique et des obligations professionnelles. Les avocats sont encouragés à exercer leur rôle dans le respect des normes juridiques et éthiques afin de maintenir l\'intégrité de la profession et de servir au mieux les intérêts de leurs clients.'
              },
            ]
          },
          {
            id: 'ems-notions',
            title: '🏥 NOTIONS DE BASE',
            rules: [
              {
                title: '🚁 Hélicoptère',
                description: 'L\'utilisation des hélicoptères est réservée uniquement aux membres du service EMS.'
              },
              {
                title: '👀 Service',
                description: 'Les EMS se doivent de se mettre en service pour effectuer des soins et ne peuvent pas se mettre en service si ils ne comptent pas prendre d\'intervention\n\nIl est interdit de prendre son service uniquement pour réanimer un ami\n\nLes services éclairs sont interdits (30 minutes minimum) sauf exception pour aider les membres des unités\n\nIl est interdit de soigner un joueur sans être en tenue (et en service) ou dans un lieu dépourvu de moyens médicaux'
              },
              {
                title: '💀 Illégal',
                description: 'Il est interdit aux EMS de faire de l\'illégal ou d\'être impliqué dans une scène illégales (sauf sous dossier)'
              },
              {
                title: '💊 Soins',
                description: 'Les EMS ont l\'interdiction d\'effectuer des soins dans le Hall d\'Accueil de l\'Hôpital'
              },
              {
                title: '📲 Appel',
                description: 'Il est interdit de faire des préférences dans le traitement des appels / réanimations. A l\'exception des demandes des autres services (L.S.P.D, B.C.S.O, FIB ect...) qui sont prioritaires.'
              }
            ]
          },
          {
            id: 'ems-reglement',
            title: '⚕️ REGLEMENT EMS',
            rules: [
              {
                title: '🚑 Véhicules',
                description: 'Vous avez l\'interdiction d\'utiliser vos véhicules EMS à des fins personnels'
              },
              {
                title: '🧾 Facture',
                description: 'Un membre des EMS à l\'interdiction de surfacturer un joueur par rapport à l\'aide médical qu\'il a reçu. Ils sont tenus de respecter une grille de tarif en fonction de l\'aide médical apporté.'
              },
              {
                title: '🔰 Réanimation',
                description: 'Ne laissez pas une personne qui vient d\'être réanimé partir comme si de rien était il faut lui mettre la facture et béquille'
              }
            ]
          },
          {
            id: 'ems-cvc',
            title: '✨ RÈGLEMENT EMS | SCÈNE CVC',
            rules: [
              {
                title: '💊 ATA / BANDAGES',
                description: 'Les individus morts se font imposer un béquille pendant 30 minutes.\n\nIl est impossible de retirer ou de réduire le temps du plâtre même après une opération à l\'hôpital.'
              },
              {
                title: '💀 Illégal',
                description: 'Il est obligatoire d’appeler la police via le Marketplace pour signaler une personne blessée par balle ou par arme blanche. Si la police ne répond pas, vous n’êtes pas tenu de rappeler.\n\nUne fois les EMS sur place, impossible pour les groupes de toucher aux corps.\n\n➤ Une fois que les EMS sont arrivés sur place et qu’ils sont en train de soigner une personne, il est strictement interdit de tirer.\n\n➤ Tant qu’aucune réanimation n’est en cours, vous êtes encore autorisé à tirer.'
              }
            ]
          },
          {
            id: 'police-enquetes',
            title: '🔍 DIVISION D\'ENQUÊTES | BANALISES',
            rules: [
              {
                title: 'Enquête / Mort RP',
                description: 'En cas d\'enquête sur un groupuscule, si vous forcez trop sur le même groupe lors des enquêtes et que vous faîtes un focus sur eux, ils sont en droit de vous kidnapper et de vous mettre un coup de pression. \n\nAprès ce coup de pression vous ne devrez pas enquêter sur ce groupe durant 3 jours, si ce n\'est pas respecté le groupe pourra faire une demande de mort RP vous concernant.'
              },
              {
                title: 'Identification',
                description: 'Pour chaque sortie de banalisé il faut être de l\'unité d\'enquêtes (drogues, suicide, banque, ect…) sinon la tenue de service Police est obligatoire.\n\nVous n\'avez absolument pas le droit d\'utiliser des véhicules non homologués (véhicules concessionnaires) : vous avez un large choix de véhicules banalisé vous devez les utiliser\n\nLes tenues civiles sont seulement autorisées pour les enquêtes. Avec plaque, vous devez être identifiable par les citoyens.\n\nVous êtes dans l’obligation de communiquer votre matricule si un citoyen vous le demande. Cependant, les agents membres d\'une division (SWAT/DOA), peuvent communiquer leur nom de code respectif (excepté si la personne en face est un agent du gouvernement/justice). Il est interdit de mentir sur son matricule ou son nom de code.'
              },
              {
                title: 'Perquisitions',
                description: 'Les perquisitions se font sous dossier auprès du procureur, sauf exception (accord du staff)\n\nLes perquisitions des groupes officielles doivent avoir au préalable été validé par les Référents Polices.\n\nLorsqu\'un individu fuit dans une propriété les agents des forces de l\'ordre ont le droit de perquisitionner la propriété afin de sanctionner le joueur de manière RP.'
              },
              {
                title: 'Indics',
                description: 'Les indics se font sous dossier auprès du staff pour en assurer le fairplay, il faut donc que la personne souhaitant devenir indic soit au préalable validé par le staff.\n\nIl faut comprendre que nous ne pouvons pas nous permettre de laisser n\'importe quelle information circulée, certains se font virer de leur groupe, et veulent se venger par rancœur, il est donc nécessaire que les indics soient correctement encadrés afin de ne pas vous faire perdre votre temps avec des informations douteuses.'
              },
              {
                title: 'Tablette Immobilier',
                description: 'Lorsque vous rentrez le nom prénom d\'une personne dans votre \'\'tablette\'\' vous avez directement accès aux différents entrepôts/maisons/garages au noms des joueurs\n\nNous ne souhaitons pas interdire l\'utilisation de ces informations : cependant nous trouvons qu\'il est plus intéressant que d\'aller trouver des informations concernant ces entrepôts & par la suite faire des filatures avec preuves des personnes liés aux entrepôts et aux organisations concernés !'
              },
              {
                title: 'Tenue',
                description: 'Votre tenue doit rester cohérente avec votre personnage et son background. Vous devez être identifiable par un citoyen.\n\nCette tenue doit être mise quand vous sortez en unité.\n\n⛔ Il est interdit :\nD’avoir une tenue similaire à celle d’un groupuscule\n\nDe ne pas avoir de plaque apparente\n\nDe ne pas avoir de Holster'
              }
            ]
          },
          {
            id: 'police-vs-illegal',
            title: '💣 RELATION POLICE VS ILLEGAL',
            rules: [
              { title: 'Plan Pneu', description: 'Les agents peuvent utiliser un plan pneu uniquement après 20 minutes de poursuite effective. Avant ce délai, son usage est interdit sauf autorisation exceptionnelle d’un haut gradé (ex : capitaine ou chef de service).' },
              { title: 'Opération', description: 'Braquage Banque (Fleeca) / Armurerie / Bijouterie : 6 agents\n\nPacifique : 12 agents + 2 HG\n\nHG = Lieutenant ou +\n\nFusillade : 6 agents  + 2 service d\'enquête\n\nPO sur agent :\n1 agent PO = 6 agents\n2 agents PO = 12 agents\n3 agents PO = 18 agents\n\nConvoi de saisie : 9 agents\n\nConvoi de prisonnier :\nDanger Normal = 6 agents\nDanger Max = 12 agents\n\nScène Atypique (Attaque gouvernementale, terrorisme, etc.) : 20 agents' },
              { title: 'Perquisition (Saisie)', description: 'Dès à présent, lorsqu\'un dossier de perquisition sur une habitation est accepté, vous aurez la possibilité de récupérer un certain % par rapport à la catégorie.\n\nArme de poing : 50%\nArme automatique : 3 armes max à saisir\nArme lourde : 1 arme max à saisir\nArme blanche : 60%\nArgent : 40%\nDrogue : 80%\nObjets illégaux : 100%\nMunitions : 50%\n\nSi dans le coffre se trouve qu\'une seule arme, peu importe la catégorie, vous pouvez la saisir.' },
              { title: 'Moto', description: 'Les patrouilles en motos sont autorisées uniquement pour les scènes suivantes :\n\nConvoi saisie / Convoi de prisonnier / Douane / PO sur agents\n\nArmurerie / Fleeca / Bijouterie / Pacifique\n\nSi l\'individu en face de vous à une moto\n\nSi vous êtes en contrôle radar et que l\'individu en face prend la fuite (même s\'il est en voiture)\n\nLors de vos patrouilles moto, si un policier en moto est impliqué dans un accident, le policier en question est dans l\'obligation d\'arrêter sa course poursuite contre le suspect et de ne pas reprendre la poursuite.' },
              { title: 'Fear RP (Police)', description: 'Si un agent crée un problème sur une scène qui met à mal le groupe illégal d\'en face, le joueur policier peut subir une Mort RP. (Exemple : No Fear excessif). Les joueurs illégaux peuvent préparer un dossier de Mort RP contre l\'agent (obligation de le faire un autre jour avec un système de roulette à 80% qui peut laisser une porte de sortie à l\'agent).\n\nSi un joueur armé est encerclé par au moins 2-3 policiers en plus de leur nombre (par exemple, s\'ils sont 2 et encerclés par 5 policiers), la police a l\'autorisation, après 3 sommations orales claires et pas rapides, de neutraliser l\'individu (situation de no fear).' },
              { title: 'Code 99', description: 'Le code 99 doit être utilisé uniquement pour les cas suivants :\n\nAgent à terre\n\nAgent blessé' },
              { title: 'CONVOI VS POLICE', description: 'Les groupes en CVC peuvent désormais vous prendre en otage si après plusieurs sommations (minimum 3), la patrouille ne part pas. Si le coup de pression ne suffit pas et sous accord du Staff, des Mort RP peuvent être autorisé contre la police.' },
              { title: 'Trash au Sol & comportement inapproprié', description: 'Il vous est STRICTEMENT interdit de trash une personne qui est au sol, même si il s’agit de votre ami, ce n’est pas tolérable.\n\nLes agents des forces de l\'ordre n\'ont pas le droit de trash, provoquer ou avoir des comportements déplacés.\n\nDe plus nous ne souhaitons pas qu\'il y ait des insinuations du style \'\'vous êtes le pire groupe\'\' \'\'vous allez pas durer, vous allez prendre l\'avion rapidement\'\'' },
              { title: 'Fusillade', description: 'Lorsqu\'une fusillade est en cours, si un EMS intervient et vous réanime vous avez interdiction de participer à nouveau à la fusillade en cours, vous avez été blessé et vous devez agir en conséquence\n\nLorsque vous arrivez sur un appel de coup de feu, vous devez faire un test de poudre pour vérifier l\'innocence d\'un individu. Si le test est positif, vous aurez le droit de palper la personne. Aucune zone de defcon n\'est mis en place sur ce type d\'appel.\n\n⛔ Il est donc interdit de fouiller un joueur qui a un test de poudre négatif et qui ne subit pas de procédure judiciaire.\n\nVous devez jouer votre fear, vous ne pouvez pas tout simplement intervenir dans une fusillade. Vous devez avoir peur de la mort et vous faire abattre.\n\nIl est désormais interdit de fouiller les corps au sol quand il y aucun VIP de choisit. (vous ne devez pas fouiller les corps pour récupérer les corps avec les plus grosses armes, vous devez selectionner les 50% aléatoirement)\n\nToutefois, lors d\'une fusillade contre la police, vous conservez la possibilité de fouiller les cadavres au sol.' },
              { title: 'Usage de l’armement', description: 'Lorsque vous entrez dans une unité d’intervention, vous obtenez le droit d’avoir une arme lourde. Il n’est pas possible de sortir cette arme hors intervention.' },
              { title: 'Descente', description: 'Lorsque vous voulez faire une descente. Celle-ci peut être validée uniquement par le Commandant / Procureur\n\nVous êtes dans l’obligation de prévenir les Référent Police 48 heures à l’avance.' }
            ]
          },
          {
            id: 'police-general',
            title: '📏 REGLEMENT POLICE',
            rules: [
              { title: 'Arrestation', description: 'Pour chaque scène LSPD/BCSO ou il y a une arrestation qui mène à une mise en cellule : un casier judiciaire doit impérativement être fait afin de garder une trace de l\'arrestation sur le MDT et ainsi faciliter le job des référents police.' },
              { title: 'Équipement', description: 'L’usage de votre équipement doit être fait de manière raisonnable et justifiable.' },
              { title: 'Hélicoptère', description: 'La prise des plaques depuis un hélico ne peut être prise en compte si la plaque n\'est pas clairement apparente (votre photos doit être RP et doit être vu)\n\nDe plus, les hélicoptères ne peuvent rester que 15 minutes en mouvement et un refuel de 5 minutes (minimum) doit être fait avant de repartir' },
              { title: 'Stockage', description: 'Le stockage d\'armement dans les coffres de voitures de patrouille est interdit.' },
              { title: 'Respect', description: 'Le respect envers vos citoyens est primordial et obligatoire. Peu importe sa façon d’être, vous êtes là pour protéger et servir.' },
              { title: 'Convois', description: 'Lorsque vous voyez des convois, il vous faut de réel raison RP de les suivre, armes sorties et vues, pétage de convoi en tout genre, mais vous devez les craindre et appeler des renforts !' },
              { title: 'Wipe, Départ des services de Police ou licenciement', description: 'Si vous quittez les services de Police vous êtes dans l\'obligation de wipe avant de partir dans l\'illégal ou d\'effectuer quelconque actions illégales si ce n\'est pas respecté vous serez wipe et sanctionné' },
              { title: 'Tirs', description: 'Les tirs dans les pneus sont autorisés en cas de No fear ou de troll pour les agents des forces de l\'ordre, les agents de Police devront toutefois justifier leur acte avec un rec à l\'appuie\n\nLes forces de l\'ordres ne sont pas autorisés à tirer en premier, mise à part pour des sommations (ou contexte RP)' },
              { title: 'Fourrière', description: 'Il est strictement interdit d’envoyer un véhicule en fourrière quand vous êtes dans un véhicule.' }
            ]
          },
          {
            id: 'police-basics',
            title: '⚠️ NOTIONS DE BASE (Police)',
            rules: [
              { title: 'Cohérence RP', description: 'Le terme " argent sale " ne doit pas être utilisé vous êtes conscient que le suspect à une grosse liasse d\'argent mais il ne faut pas faire de distinction entre de l\'argent propre ou sale, à la limite vous pouvez la qualifier d\'argent non déclaré APRES avoir demandé un justificatif au suspect' },
              { title: 'Respect du Mass RP', description: 'En tant qu’agent de police vous n’avez pas à aller sans renfort dans des lieux-dits dangereux SANS raison (quartiers de gang, fusillade sauf exceptions…)' },
              { title: 'Pit RP', description: 'Les pits sont strictement interdits : soyez fairplay, si un joueur abuse ne répondez pas par des pits' },
              { title: 'Fear RP', description: 'Si vous êtes pris en otage vous devez avoir peur pour votre vie, ou pour celle de l’otage\n\nEn tant qu’agent de police vous n’avez pas à aller sans renfort dans des lieux dits dangereux' },
              { title: 'Raccourcis RP', description: 'Une couleur ne définit pas automatiquement l’appartenance à un groupe illégal ! \n\nDe même, une personne masquée ne peut être reconnue si elle ne vous laisse pas d’indice.\n\nLes raccourcis RP sont sanctionnables, une couleur ne définit pas un joueur comme appartenant à un gang ou une organisation, tant qu\'il n\'y a pas de revendication il doit vous sembler être un simple civil.\n\nIl est interdit de faire des suppositions hâtives basées sur des apparences ou des stéréotypes d\'un groupe/joueur.' },
              { title: 'Photos preuve / VIDéO PREUVE', description: 'L’usage des Dashcam où bodycam sont constamment en patrouille. Il sera donc possible d’utiliser les vidéos.\n\nSi vous vous trouvez hors de votre patrouille, aucune dashcam ou bodycam n’est activée. De même pour les caméras de surveillance dans les Bâtiments.\n\nPour autant, cette règle n’est pas applicable pour les divisions d’enquête/intervention qui eux devront utiliser des outils RP pour prendre des preuves.' },
              { title: 'Win RP', description: 'Nous ne sommes pas là pour gagner à tout prix, nous sommes là pour offrir des scènes, Vous êtes membres des forces de l\'ordre vous êtes sur-armés, sous kevlar, et vos armes vous sont donnés gratuitement, prenez le en considération ! Vous n\'avez rien à perdre\n\nLe Code 99 est un outil mis en place pour vous afin de faire un appel de renfort quand un agent est en danger. Toutefois, lorsque vous êtes braqué, il est interdit de faire usage de cette option. Vous devez jouer votre Fear RP.' },
              { title: 'Fairplay', description: 'Ce n\'est pas car un joueur est masqué que directement il faut le fouiller et le loot, vous lui faites un rappel, lui signalez que le port du masque est interdit, pareil pour le Holster.\n\nNe prenez pas l\'intégralité de l\'inventaire des joueurs, uniquement les biens illégaux à la limite\n\nNe pas loot les joueurs coma (sauf exception fusillade...)\n\nInterdiction de prendre la carte d\'identité d\'un joueur sans lui avoir demander au préalable (même si il est coma, prenez son ID au pire si nécessaire)\n\nIl peut arriver que, lors de poursuites, vous entriez involontairement en collision avec le véhicule que vous poursuivez. Restez fairplay et laissez-le repartir. Se comporter de manière fairplay dans cette situation ne donnera lieu à aucune sanction.' }
            ]
          },
          {
            id: 'police-illegal-points',
            title: '🏝️ POINTS ILLEGAUX',
            rules: [
              { title: 'Points illégaux', description: 'Les forces de l’ordre ne peuvent pas chercher les points de drogues, ni même les camper une fois découverts (sauf exception division) qui ont le droit de passer de temps à autre afin de vérifier les points.\n\nIl est interdit de camper ou de tourner fréquemment autour des points de drogue (traitement + fabrication).\n\nVous avez le droit de vous y rendre mais cela doit être fait uniquement au bout d\'un certain temps (référez vous à vos lead divisions), vous devez le notifier dans un salon discord afin que vos collègues n\'y retournent pas de suite non plus' },
              { title: 'Quartier chaud', description: 'Lors d’une interpellation dans un quartier chaud il vaut mieux faire au plus vite afin d’éviter de créer des tensions.\n\nLes quartiers ne sont pas des zones de non droits pour les agents de Police, il est dans leur droit que de passer dans les quartiers lorsqu\'ils sont en course poursuite.' },
              { title: 'A surveiller', description: 'Le Go Fast et la pêche illégale , Chasse sont des points sur lesquels vous pouvez effectuer des vérifications fréquemment.' },
              { title: 'Transaction', description: 'La prise d’information devant les quartiers de groupe doit être limitée. Vous ne pouvez pas faire constamment.' },
              { title: 'Laboratoire', description: '⛔ Il est interdit : \nIl est interdit de camper les laboratoires & récolte de drogue les délais (Délai de 3 heures pour les points de récolte et 3 heure pour les labos)\n\n💡 Comment faire un dossier de perquisition sur un Laboratoire ?\nPour faire un démantèlement sur un laboratoire/récolte, vous devez soumettre un dossier aux référents police pour obtenir leur autorisation.\n\nPour réaliser un démantèlement sur un laboratoire/récolte de drogue vous devez constituer un dossier avec ces points là nécessaire:\n\nTrouvez la position du laboratoire/récolte de drogue (1ère preuve)\n\nTrouvez des informations sur cette récolte/laboratoire à l\'aide d\'interrogatoire plusieurs preuves de ce genre doivent apparaître dans le dossier pas qu\'une seule (2ème preuve)\n\nInterpeller des véhicules afin de prouver que les vans ont des choses illégales provenant du laboratoire dans leurs camions avec un délit obligatoirement plusieurs preuves de ce genre doivent apparaître dans le dossier pas qu\'une seule (3ème preuve)\n\nProuvez que le laboratoire ou la récolte est toujours fonctionnel et qu\'il a du passage dessus (4ème preuve)' }
            ]
          },
          {
            id: 'police-civil',
            title: '⚜️ AGENT EN CIVIL',
            rules: [
              { title: 'Civil', description: 'Les membres de la  Police en civil n’ont pas le droit d’avoir leur équipement de Police en dehors de leur service ! \n\nCette règle vise à vous protéger afin qu\'aucun débordement ne puisse avoir lieu en cas de tilt, ou de scène désagréable' },
              { title: 'Comportement en civil', description: 'Vous restez membre de la  Police vous ne pouvez pas vous permettre de devenir des ‘gangster’ en dehors de votre service. (Pas de bagarre, de menaces ect...)\n\nDe plus, vous n\'avez pas le droit d\'effectuer d\'actions illégales)' },
              { title: 'Cohérence RP', description: 'Vous n’avez pas le droit de divulguer des informations internes de la  Police !' },
              { title: 'Vente', description: 'Il est STRICTEMENT interdit de vendre des équipements de Police à des civils (lourdes sanctions en cas de non respect)' }
            ]
          },
          {
            id: 'police-heists',
            title: '⛓️  BRAQUAGES',
            rules: [
              { title: 'Règle général au braquage', description: 'Votre rôle est de faire sortir les personnes afin qu’une course poursuite puisse avoir lieu, vous devez donc attendre dans votre véhicule et ne pas forcer l’arrestation. \n\nFavorisez les négociations, puis la course poursuite, cependant n\'oubliez pas que vous êtes là pour vous amuser et que vous pouvez également proposer des scènes atypiques. N\'agissez pas comme des robots, soyez créatif et proposez des choses innovantes, ne rentrez pas dans une routine ! \n\nLa sécurité des otages est votre priorité, les assauts sont déconseillés (autorisation uniquement si les otages sont en danger, avec tirs à restreindre & avec rec à l\'appuie pour justifier l\'assaut), vous vous devez d’être fair play dans les négociations également' },
              { title: 'Otage', description: 'Les otages ne doivent pas être traité comme des criminels, aucun abus ne sera toléré\n\nUn otage n\'est pas supposé être fouillé puis loot, il faut comprendre qu\'ils ont déjà été contraint de participer à une scène otage, vous devez être fairplay vis à vis de cela' },
              { title: 'Course poursuite / Règles relatives au course poursuite', description: 'Braquage de supérette / ATM  : Le nombre de véhicule doit être proportionnel au nombre de personne dans le véhicule (maximum 2 véhicules par poursuite)\n\nBraquage de Bijouterie / Fleeca / Pacifique banque : Le nombre de véhicule peut être suppérieur au véhicule (côté illégal) en effet ce sont des braquages relativement important mais soyez tout de même fairplay' }
            ]
          },
          {
            id: 'police-weapons',
            title: '🔪 ARMES',
            rules: [
              { title: 'La Police n’a pas pour but de tirer, vous n’êtes pas autorisé à tirer (sauf exception, tirs de suppression, et sommation)', description: '' },
              { title: 'Règlementation armes', description: 'Par souci de fairplay, lorsque vous êtes sur une scène impliquant des armes lourdes en face, vous avez le droit de votre côté, de sortir 1 arme lourde en plus du nombre d\'armes lourdes des criminelles en face. Cette règle ne concerne pas le SWAT s\'il est déployé sur une scène, cependant le SWAT doit être déployé pour de réelles raisons, si en face il n\'y a que des armes légères, il n\'y a pas d\'utilité à le déployer (un SWAT sous pistolet n\'est pas logique).\n\nLes armes ne sont à sortir que en cas de Defcon mise à part dans les situations qui le requierent (armes lourdes en face) la Police a le droit à avoir une arme lourde supplémentaire\n\nExemple : pacifique banque avec 3 tec9 sortie côté illégale : la Police peut sortir 4 armes lourdes' },
              { title: 'Munitions Polices', description: 'Pistolet de combat : Munitions : 90\n\nMP5 : Munitions : 150\n\nADP de combat : Munitions : 150\n\nM4A1 : Munitions : 150\n\nTar-21 : Munitions : 150\n\nSpas-12 Munitions : 30\n\nG-36 : Munitions : 150\n\nFlashball : Munitions : 35\n\nSi vous avez un flashball + un fusil à pompe : Munitions: 45' }
            ]
          }
        ]
    },
    {
        id: 'reglement-illegal',
        title: 'Règlement Illégal',
        categories: [
          {
            id: 'illegal-important',
            title: '🚨 REGLES IMPORTANTES (GLOBALEMENT, VEHICULES, TENUES, ECT...)',
            rules: [
              { title: 'Interdictions Générales', description: 'Pas de retour quartier après une course-poursuite, avec la police ou un groupe.\n\nNe mentez pas sur les blessures, évitez les fausses allégations.\n\nNe campez pas un quartier.\n\nÉvitez le trash-talk sans raison valable. Soyez fair-play envers les autres joueurs.' },
              { title: 'Alliances', description: 'Interdit d\'établir des alliances sauf à des fins commerciales.\n\nÉchanges d\'informations autorisés contre de l\'argent , mais alliances pour combattre un ennemi commun sont interdites.' },
              { title: 'Tenues', description: 'Portez une tenue cohérente avec votre personnage ou groupe.\n\nStrictement interdit de porter un gilet pare-balles en tenue si vous avez pas l\'item qui vous protège vraiment.' }
            ]
          },
          {
            id: 'illegal-heists',
            title: '🏪 BRAQUAGES (SUPERETTE, ATM, FLEECA, BIJOUTERIE, ECT...)',
            rules: []
          },
          {
            id: 'illegal-drugs',
            title: '🍂 REGLES DROGUES | TRANSACTION | VENTES',
            rules: [
              { title: 'Recolte de drogue', description: 'Toutes transfert de drogue pour une transaction doit être fait dans les véhicules de la catégorie Vans suivant, voici la liste des véhicules utilisable : Burrito, Burrito Custom, Burrito Du Lost, Minivan Custom, Moonbeam, Moonbeam Custom, Paradise, Pony, Pony Green, Rumpo, Rumpo Trail, Speedo, Speedo Custom, Surfer, Surfer Custom, Surfer Rouillé, Youga, Youga Classic, Youga Classic 4x4, Youga Custom\n\nLes indépendants ont la possibilité de collecter des matières premières pour les groupes officiels moyennant une compensation financière.' },
              { title: 'Production de Drogue', description: 'Civiles, petites frappes et habitants peuvent produire.\nSeulement les groupes officiels peut revendiquer les points de drogues' },
              { title: 'Vente de Drogue / Transaction / RECOLTE', description: 'Le crack est autoriser uniquement a produire par les indépendants' },
              { title: 'Fours illégaux', description: 'Police autorisée à surveiller et intervenir.' },
              { title: 'Interdictions de Vente', description: 'Interdit de vendre à moto, vélo, et quad.\nAutorisation pour les MC (Moto Club) avec accord préalable des référents illégaux\nInterdit de vendre en Zone Safe.' },
              { title: 'Interdictions de Transactions / RDV', description: 'Interdit dans une instance et zones safe.' }
            ]
          },
          {
            id: 'illegal-hostage',
            title: '💥 REGLES PRISE D\'OTAGE | RENDEZ VOUS',
            rules: [
              { title: 'Conditions pour prendre en otage', description: 'Conflit RP et/ou scène de braquage\nSoyez attentif aux zones de MassRP et modérez vos actions.\nNe braquez pas dans les zones safes.\nRespectez le règlement global.\nVous devez fournir à l\'otage de la nourriture et de l\'eau s\'il en a besoin.' },
              { title: 'Rançon', description: 'Interdit au demandes de rançon sur un agent de police (Ticket Staff autoriser pour le faire ).\nAutorisation de voler les chaînes, des lunettes, habits en tout genre pour flex face aux faits de gagner, etc. (sans abus)' },
              { title: 'Pour braquer quelqu’un', description: 'il vous faudra avoir de réelles raisons RP (vous ne pouvez pas le braquer sans raison, et vous ne pouvez pas forcer quelqu’un à retirer de l’argent ou autre…) ( sauf racket a vue de 50% de la drogue )' },
              { title: 'Est interdit', description: 'Loot d\'armes sur un joueur : Il est interdit de looter une arme sur un joueur sauf si le joueur fait un nofear vous avez le droit de tout prendre ( sauf téléphone et outcoin )\nLoot du téléphone : Vous pouvez prendre le téléphone d\'un joueur, mais vous devez le lui rendre par la suite. Il est interdit de supprimer les contacts, bien que vous puissiez supprimer les informations vous concernant si vous avez été pris en photo.\nFreeloot : Le freeloot, c\'est-à-dire racketter un joueur au hasard juste pour son argent ou ses objets, est strictement interdit. Le racket est autorisé uniquement pour voler 50 % de la drogue d\'un joueur )\nBraquage pour forcer un retrait d\'argent : Il est interdit de braquer un joueur pour le forcer à retirer de l\'argent de sa banque.\nLoot interdit sur certains points : Le looting, le vol et le braquage sont interdits sur les points suivants : pêche illégale, GoFast, vente d\'objets illégaux, zones safes. De plus, il est interdit de voler le contenu des véhicules de farm.\nRush otages : Il est interdit de précipiter une prise d\'otages.\nPrise de faux otages : Il est interdit de prendre de faux otages.\nAbus des demandes de rançon : Il est interdit d\'abuser des demandes de rançon.\n"Il est interdit de tuer un otage s’il a joué correctement sa scène et respecté le fear RP. Vous avez le droit de le tuer uniquement si la police ne répond pas à vos demandes ou si l’otage ne respecte pas le fear RP"' },
              { title: 'Points Illégaux', description: 'Si vous êtes en train de récolter de la drogue, de fabriquer des pochons, ou de blanchir de l\'argent, les membres de groupes officiels rivaux ont le droit de récupérer tout ce qui est lié à votre activité.' },
              { title: 'Braquage Service public | Entreprise', description: 'Braquage d\'EMS en service : Il est interdit de braquer un EMS en service.\nBraquage d\'un agent des forces de l\'ordre : Il est généralement interdit de braquer un agent des forces de l\'ordre, sauf dans certaines conditions spécifiques qui peuvent être définies en fonction des relations entre joueurs et la police.\nBraquage membre du Gouvernement : Il est strictement interdit de braquer un membre du gouvernement, car ils sont des représentants de l\'autorité en jeu. De plus, toute attaque contre les membres du gouvernement nécessite une approbation préalable du staff.\nFaux appels : Il est interdit de faire de faux appels dans le but de braquer un employé en service ou de l\'appeler pour le braquer ensuite.\nLieu d\'entreprise : Il est strictement interdit de braquer sur un point d\'entreprise (qu\'il s\'agisse d\'un point de farm, de vente, ect...)' },
              { title: 'Règles autres (rendez vous, groupes officiels)', description: 'Organisation de rendez-vous illégaux : Il est interdit d\'organiser des rendez-vous illégaux dans des instances.\nTir lors de la prise d\'otages : Il est interdit de tirer lorsque le groupe adverse a des otages, car cela comporte un risque de mort RP des otages.\nTentative de prise d\'otages : Il est interdit de tenter de prendre des otages alors que le groupe adverse en a déjà.' },
              { title: 'Mort RP pour un Otage', description: 'Un otage peut subir une mort RP s\'il ne montre pas de peur lors de la prise d\'otages ou si son groupe ne se présente pas à la négociation.\nNon-respect du "Fear Otage" : Il est interdit de ne pas respecter le "Fear Otage", c\'est-à-dire ignorer le risque de mort RP pour le joueur pris en otage.' },
              { title: 'Autorisation de Tirer sur Rendez-Vous', description: 'Autorisé sous certaines conditions, si le groupe ayant les otages décide de tirer.' },
              { title: 'Plan Pneu en Cas de "No-Fear"', description: 'Les tirs sur les pneus sont autorisés après 10 minutes de poursuite. Une fois 2 pneus crevés, le véhicule doit être immobilisé."' }
            ]
          },
          {
            id: 'illegal-best-off',
            title: '📹 Règles concernant les Best Off',
            rules: [
              { title: 'Publication', description: 'Vidéo en mode non répertorié et accord des référents illégaux avant publication.' },
              { title: 'Contenu', description: 'Moments drôles, mises en situation, image positive du groupe et du serveur.\n\nMaximum 50% de scènes de GF, contextualisées.' },
              { title: 'Interdictions', description: 'Pas de vidéos exclusivement axées sur les conflits (GF).\nPas de commentaires, musiques provocantes ou contenu incitant à la haine.' }
            ]
          },
          {
            id: 'illegal-kevlar',
            title: '🔫 REGLES CONCERNANT KEVLAR',
            rules: [
              { title: 'Utilisation', description: 'Interdictions :\nPas d\'utilisation de bugs pour cacher le Kevlar (doit être visible).' }
            ]
          },
          {
            id: 'illegal-vehicles',
            title: '🚗 REGLES VEHICULES',
            rules: [
              { title: 'Convois', description: 'Les véhicules doivent porter vos couleurs lors d\'actions illégales.\nConvois de groupes indépendants limités à 4 véhicules maximum + 1 guetteuse qui ne fait pas partie du convoi.\nLes convois ne sont autorisés qu\'en temps de guerre.\nSeuls les véhicules du catalogue Gangs/Organisations sont autorisés.\nInterdiction d\'avoir le même véhicule identique dans un convoi.\nRaisons pour être à plus de 4 véhicules : Transactions de drogues, événements validés par les référents.' },
              { title: 'Véhicules boutiques', description: 'En temps de guerre, les véhicules boutiques ne peuvent être utilisés pour éviter des avantages injustes.\nInterdiction d\'utiliser des véhicules boutiques en convois.' }
            ]
          },
          {
            id: 'illegal-global',
            title: '🌏 REGLEMENT GLOBAL',
            rules: [
              { title: 'Nombre de membres', description: 'Effectif groupes indépendants\n15 membres maximum groupes indépendants' },
              { title: 'Informations', description: 'Changement de lead possible avec autorisation des référents.\nChangement de quartier avec approbation des référents staff' },
              { title: 'Interdictions PF', description: 'Le fear organisation est une notion que vous devez prendre en considération en toute circonstance.\nLe fear gang à l\'égard des groupes indépendants doit s\'établir en RP.\nRevendication du QG d\'un gang ou d\'une organisation.' },
              { title: 'Quartier', description: 'La revendication de quartiers est autorisée pour les groupes indépendants , mais sous certaines conditions strictes.\n\nTout d\'abord, il est primordial de noter qu\'aucun massRP ne s\'applique dans le quartier des groupes indépendants.\n\nIl n\'est pas possible d\'amender des joueurs vivant dans votre quartier\n\nDe plus, il est strictement interdit de revendiquer le quartier d\'un gang ou le quartier général d\'une organisation.\n\nConcernant les quartiers réservés aux groupes indépendants, il existe des conditions spécifiques à respecter. Certains quartiers sont exclusivement dédiés aux groupes indépendants, mais l\'accès à ces quartiers est soumis à l\'approbation des référents Staff. Cela signifie que les groupes intéressés doivent contacter les référents staff et discuter des conditions requises pour obtenir l\'accès à ces quartiers réservés.' }
            ]
          }
        ]
    },
    {
        id: 'groupes-illegaux',
        title: 'Groupes Illégaux',
        categories: [
          {
            id: 'illegal-groups-common',
            title: '🌹 Règles Communes',
            rules: [
              { title: 'Obligations pour les membres de groupe', description: 'Wipe avant de rejoindre/quitter un groupe officiel.' },
              { title: 'Interdictions', description: 'Pas deux fois le même nom sur différents personnages.\nNe pas rejoindre deux groupes officiels avec le même personnage.' },
              { title: 'Interdictions Générales', description: 'Pas de participation à des actions illégales sans recrutement.\nPas de revendication sans recrutement.\nPas d\'utilisation de véhicules non autorisés en CVC (Guerre).' },
            ]
          },
          {
            id: 'illegal-groups-lead',
            title: 'Lead Groupe',
            rules: [
              { title: 'Responsabilités', description: 'Tenir le groupe correctement.\nÉviter les problèmes inutiles.\nMaintenir la cohérence dans le rôle Play.\nÉviter la haine HRP.\nAbandons de projet d\'un lead principal / wipe projet anticipé : Black Liste leads de 2 mois (réserve de droit pour les référents illégaux en fonction de la situation).' },
            ]
          },
          {
            id: 'illegal-groups-events',
            title: '🥳 Évènement',
            rules: [
              { title: 'Obligations', description: 'Deux événements par mois pour gang et organisation, sans récompense du staff.' },
              { title: 'Évènements supplémentaires (sous dossier)', description: '50% des récompenses fournies par le staff au-delà des deux obligatoires.\nAide possible du staff pour encourager l\'organisation et la participation.' },
              { title: 'Format', description: 'Petits événements : informer le staff, pas de format Google Slide/validation staff requis.\nGros événements : comptent dans le quota, staff, évènement à faire voter aux référents illégaux.' },
              { title: 'Intervention policière', description: 'Non interdite lors des gros événements en mode trame.\nPossible demande de garantie de remboursement auprès du staff, confirmée avant l\'événement.' },
            ]
          },
          {
            id: 'illegal-groups-inter-orga',
            title: '🧩 Système Inter-orga',
            rules: [
              { title: 'Règles générales', description: 'Délai de 4 jours pour rejoindre un groupe après départ/exclusion.' },
              { title: 'Exceptions', description: 'Délai levé lors de l\'acceptation d’un projet (sous 3 jours, pour tous les membres du dossier).\nDélai ignoré en cas de wipe projet par staff ou lead.\nDélai non appliqué après 1 mois dans le projet pour ceux ayant quitté un groupe.\nDemandes d\'intégration en cas d\'exclusion jugée injuste acceptées.' },
            ]
          },
          {
            id: 'illegal-groups-heists',
            title: '⭐ BRAQUAGEs POSSIBLES gang | organisation',
            rules: [
              { title: 'Human labs', description: 'Validation par les Référents Police : Comme pour la Pacific Bank, ce braquage doit être validé par le pole illégal.  Informez nous pour que nous puissions coordonner avec eux leur disponibilité pour cette opération.\n\nInfiltration de l\'Human Labs :\nUtilisez des bateaux pour accéder à l\'arrière du bâtiment.\nEntrez par les conduits pour minimiser les risques de détection.\nAssurez-vous d\'être bien armé et avancez prudemment en équipe.\n\nGestion des Otages et Négociation :\nFormez une équipe pour prendre des otages et amenez-les à l\'entrée de l\'Human Labs.\nUtilisez la négociation avec la police pour gagner du temps et sécuriser vos positions.\n\nÉquipement Nécessaire :\nTenues de plongée pour l\'infiltration aquatique.\nArmes pour la défense et l\'attaque.\n\nCes conseils et informations vous aideront à planifier et exécuter le braquage du Human Labs de manière efficace et sécurisée. Assurez-vous de respecter toutes les règles et procédures pour une expérience de jeu équitable et immersive.' },
              { title: 'Cibles disponibles sur dossier RP', description: 'Sur Outland RP, plusieurs lieux stratégiques et hautement sécurisés sont disponibles pour des braquages uniquement accessibles via un dossier RP validé par le staff. Ces opérations nécessitent une préparation sérieuse, une organisation solide et une réelle implication en jeu.\n\nVoici les cibles actuellement disponibles :\n\n🔸 La Pacific Standard Bank – Le plus gros braquage bancaire de la ville. Sécurité renforcée, grande récompense.\n🔸 Le Human Labs – Un complexe scientifique gardé, accès limité aux groupes les plus organisés.\n🔸 L\'Armurerie Militaire – Une opération risquée pour récupérer de l’équipement lourd et des armes rares.\n🔸 Le Diamond Casino – Cible luxueuse, technologie de pointe, mais gros butin à la clé.\n🔸 Le Centre de Données – Pour les groupes plus discrets. Ici, ce sont les informations qui valent de l’or.\n🔸 Le Club 77 – Un braquage plus underground, mêlant infiltration, contacts, et corruption.' },
            ]
          },
          {
            id: 'illegal-groups-shooting-calls',
            title: '💥 FUSILLADE CALL DE TIRER | CALL FK',
            rules: [
              { title: 'Conditions de Call Légitime', description: 'Pas de Fear (n\'allez pas vous-même NoFear et ensuite donner l\'ordre de tirer !)\nPrise de position (par exemple, tournez à droite ou montrez le dos à l\'ennemi).\nNe joue pas les prise d\'otage' },
              { title: 'Explications et Modifications', description: 'Clarification de la Prise de Position : La prise de position est considérée comme un motif légitime de tirer si l\'ensemble du groupe adverse tourne. Par exemple, tout le groupe doit tourner le dos ou être distrait. Un appel basé seulement sur deux ou trois membres tournant le dos n\'est pas valide.\n\nNo Fear : Pour limiter le chaos, un call ne sera légitime qu\'après l\'observation de deux comportements distincts de No Fear du groupe adverse.' },
              { title: 'Points Supplémentaires', description: 'Guerres sans PO : Même en l\'absence de PO dans les conditions de guerre, le No Fear n\'est pas tolérable. Que ce soit dans un CVC ou une scène RP, lever les mains sous la menace d\'une arme est obligatoire, faute de quoi cela sera considéré comme un No Fear (sanctionnable).' },
            ]
          },
          {
            id: 'illegal-groups-vehicles',
            title: '✨ REGLES UTILISATIONS VEHICULES',
            rules: [
              { title: 'Règles Véhicules Boutique', description: 'Interdits en convoi (groupe officiel).\nUtilisables dans les actions illégales.\nEn guerre, pas d\'utilisation pour éviter les avantages.' },
              { title: 'Raisons pour Convoi de plus de 6 véhicules', description: 'Transaction de drogue / récolte.\nInterception d\'un véhicule adverse.\nÉvénements validés par le staff.\nConvoi de saisie LSPD/BCSO.\nAprès scène, retour aux convois traditionnels.' },
              { title: 'Informations Supplémentaires', description: 'En guerre, utilisez les véhicules de votre catalogue.\nLes orgas peuvent utiliser des véhicules civils hors opérations,\nEn poursuite, maintenez un jeu cohérent, évitez les comportements inappropriés, restez fair-play.\nIl est proscrit de stocker des munitions dans les coffres des véhicules pendant un CVC dans le but de se ravitailler lors d\'une fusillade.' },
            ]
          },
          {
            id: 'illegal-groups-business',
            title: '🍂 BUSINESS GROUPE OFFICIELS',
            rules: [
              { title: 'Territoire', description: 'Interdiction d\'entraver/taxer les actions illégales primaires des autres joueurs : Les groupes officiels ne peuvent pas perturber ou taxer les activités illégales de base des autres joueurs (comme les braquages, etc.) sous prétexte que la zone leur appartient, sauf pour la vente de drogue et cambriolage dans leurs territoires.' },
              { title: 'Drogue', description: 'Taxation basée sur le prix de revente du groupe qui revendique le business\nLimite de taxation pour la revendication de point illégaux : Les taxes pour la revendication sont plafonnées à un maximum de 20,000$ par semaine.' },
              { title: 'Règles concernant les revendications de Business', description: 'Pour assurer un environnement équilibré et stratégique dans les conflits pour le contrôle de businesses :\n\nCooldown après perte de business : Si un groupe perd un business après une guerre, il doit attendre 30 jours avant de pouvoir tenter de récupérer la revendication, que ce soit en tant qu\'attaquant ou défenseur du business.\nCooldown après perte de contrôle de zone : En cas de perte de contrôle d\'une zone, un cooldown de 30 jours est imposé avant de pouvoir réattaquer pour reprendre le territoire.' },
              { title: 'Gunlead | Business Organisation & Gang', description: '🔫Règles GL (GunLead)\nDroit du staff de retirer le business en cas de mauvaise gestion : En cas de mauvaise gestion ou de non-respect des règles, le staff se réserve le droit de retirer l\'accès au GunLead à un groupe.\n\n🔍Récupération du GL (GunLead)\nDéclaration de guerre ouverte nécessaire : Avant de s\'attaquer au laboratoire d\'arme d\'un groupe, il est impératif d\'informer clairement le groupe ciblé de vos intentions de récupérer le business.\nInterception des speedos autorisée pour collecte de preuves : Pendant cette phase, il est permis d\'intercepter des speedos pour obtenir des preuves, mais vous avez le droit de récuperer uniquement 50% de la drogue qu\'il y a dans le fourgon et le joueurs' },
            ]
          },
           {
            id: 'illegal-groups-war',
            title: '🔥 GUERRE GROUPES OFFICIELS',
            rules: [
              { title: 'Raison de la guerre', description: 'Une guerre ne peut être lancée que si les groupes n’ont plus de terrain d’entente.\nUne raison cohérente et justifiée est obligatoire pour débuter un conflit.' },
              { title: 'Demande préalable au staff', description: 'Avant toute déclaration de guerre, une demande officielle doit être faite au staff dans le salon illégal de votre groupe.\nLa guerre ne peut commencer qu’après approbation du staff.' },
              { title: 'Supervision du staff', description: 'Au minimum, deux membres du staff doivent surveiller la scène durant toute la durée de la guerre.' },
              { title: 'Vérifications du staff', description: 'Contrôle des cheats : AIMBOT, STRAFF, PACKS GRAPHIQUES, NO BUSH, NO WATER, PIT VOITURE.\n\nSeules les Backeuse (motos) sont autorisées à monter sur les hauteurs au début du combat.' },
              { title: 'Vérification des véhicules et participants', description: '5 véhicules de gang doivent être présents, avec au moins 2 personnes par véhicule.\n\nUne moto est autorisée avec un maximum de 2 personnes.\n\nVérification des véhicules conforme via les catégories voiture et moto du document serveur.' },
              { title: 'Négociations obligatoires', description: 'Les groupes doivent négocier avant et après la guerre afin de trouver un arrangement possible.\nSi aucun accord n’est trouvé, la guerre peut être déclarée.' },
              { title: 'Limite des guerres', description: 'Une seule guerre par mois est autorisée pour chaque groupe attaquant.\nLe motif peut être un business spécifique (matériaux ou drogues), mais limité à un seul business par guerre.' },
              { title: 'Restrictions en combat', description: 'Interdit de tirer depuis une voiture pendant la guerre.\n\nInterdit de remonter dans son véhicule tant que la guerre n’est pas terminée.' },
              { title: 'Interactions avec la LSPD et EMS', description: 'Interdit de tuer les agents de police et EMS déjà sur place.\n\nVous pouvez tirer sur les véhicules pour les repousser, mais pas sur les agents eux-mêmes.' },
              { title: 'Règles spécifiques pour la LSPD', description: 'La LSPD doit rester à distance de la zone de guerre.\n\nUne fois sur place, les policiers doivent rester dans leurs véhicules et se rendre directement aux corps au sol pour le comptage.\n\nIls utiliseront la commande /porter pour séparer les membres des groupes, afin que le staff puisse déterminer le vainqueur.\n\nSi trop de policiers sont présents, ils peuvent prendre en chasse les gagnants de la guerre.' },
              { title: 'Amendes et peines', description: 'Chaque mort sur la zone de guerre entraîne une amende de 30 000 $ par personne.\n\nEn plus, une peine de prison de 25 minutes sera appliquée une fois le suspect en poste de police.' },
            ]
          },
          {
            id: 'illegal-groups-habitants',
            title: '🏡 REGLEMENT HABITANTS',
            rules: [
              { title: 'Interdictions', description: 'Pas de production ou traitement de drogue pour un autre groupe.\nPas de participation directe aux actions illégales du gang (conflits, guerres, prises d\'otages).\nPas de participation aux transactions de drogue du gang.\nPas de participation aux braquages de la Plateforme.\nPas de vol des biens appartenant au groupe officiel (risque de sanction).' },
              { title: 'Activités Autorisées', description: 'Récolte de matières premières pour la fabrication de drogue pour leur groupe.\nVente de drogue aux PNJ.\nRéalisation de braquages\nParticipation aux cambriolages\nPrésence lors des événements de leur gang (autorisation nécessaire des référents illégaux).\nGestion du four avec les membres du gang (interdit sans présence d\'un membre du gang).\nSurveillance et défense du quartier.' },
              { title: 'Limite d\'Habitants', description: 'Maximum de 15 habitants par gang.\nObligation de se revendiquer sous le nom de groupe auquel on appartient.' },
              { title: 'Statut des Habitants et Passage au Rang Supérieur', description: 'Évolution vers le Rang de Membre : Après avoir fait leurs preuves, les habitants peuvent devenir membres officiels.\n\nConditions pour le Wipe :\nSi un habitant a déjà wipe pour devenir habitant, il peut rejoindre le groupe sans rewipe.\nSi un habitant n’a pas encore wipe, il devra le faire avant de rejoindre le groupe.' },
              { title: 'Règles supplémentaires', description: 'Flexibilité du Statut : Les habitants peuvent quitter leur statut sans wipe.\nRisques et Trahisons : Les habitants peuvent trahir leur gang, mais le gang peut mort RP un habitant trahissant en cas de preuve.\nNécessité pour les leads : Nommer un gérant habitant pour communiquer les ID uniques aux référents illégaux afin d\'éviter des problèmes lors des actions du gang.' },
            ]
          }
        ]
    },
    {
        id: 'entreprise',
        title: 'Entreprise',
        categories: [
           {
            id: 'entreprises-tous-types',
            title: '🌐 Tout type d’entreprises',
            rules: [
              { title: 'Interdictions en run', description: 'En run, il est interdit et considéré comme Win Rp de ranger son véhicule dans un garage public afin de le sortir sur une autre zone pour gagner du temps. De même qu\'il est interdit de ranger tout véhicule dans un Benson pour augmenter sa capacité.' },
              { title: 'Vol dans les coffres', description: 'Tout vol dans le coffre d\'une entreprise, quel qu\'il soit, est interdit et passible d\'un ban.' },
              { title: 'Run aériens', description: 'Les run en avion ou hélicoptère sont interdits sauf pour les entreprises dont c’est le rôle (ou autorisation du staff suivant cohérence).' },
              { title: 'Publicité', description: 'Si vous avez besoin de mettre en avant vos publicités, vous devez voir ceci avec une entreprise journalistique.' },
              { title: 'Guerres d\'entreprises', description: 'Les guerres entre vos entreprises sont interdites, en cas de problèmes, n’hésitez pas a parler a vos référents avant que ça dégénère.' },
              { title: 'Usurpation d\'identité', description: 'Il est interdit de se faire passer pour une autre entreprise.' },
              { title: 'Concurrence déloyale', description: 'Il est interdit de vendre sur les lieux d’autres entreprises.' },
              { title: 'Location de véhicules de farm', description: 'Les employés sont autorisés à louer des véhicules pour farm (Camions). En cas de perte (crash serveur, bugs) vous pouvez vous faire rembourser mais avec des preuves.' },
              { title: 'Véhicules personnels autorisés', description: 'Les véhicules personnels de type SUV et OFFROAD sont autorisés pour les run dans l\'entreprise.' }
            ]
          },
          {
            id: 'entreprises-night',
            title: '💃 Entreprises “Night”',
            rules: [
              { title: 'Soirées hebdomadaires', description: 'Bar et boîte de nuit doivent effectuer au moins 3 soirées par semaine.' },
              { title: 'Collaborations', description: 'Faire une collab avec une entreprise au moins 4 fois par mois.' }
            ]
          },
          {
            id: 'entreprises-ltd',
            title: '🏪 Entreprises “LTD”',
            rules: [
              { title: 'Vente extérieure', description: 'Il est autorisé de vendre à l’extérieur de votre entreprise livraison (véhicules de services).' }
            ]
          },
          {
            id: 'entreprises-fastfood',
            title: '🍔 Entreprises “FAST FOOD”',
            rules: [
              { title: 'Contrats', description: 'Il est fortement conseillé de créer des contrats avec différentes organisations publiques, privées etc…' },
              { title: 'Vente extérieure', description: 'Il est autorisé de vendre à l’extérieur de votre entreprise (véhicules de services).' }
            ]
          },
          {
            id: 'entreprises-farm',
            title: '🌾 Entreprises “Farm”',
            rules: [
              { title: 'Quota employés', description: 'Les patrons doivent instaurer un quota minimum pour les employés à faire par semaine.' },
              { title: 'Événements', description: 'Les patrons doivent proposer 2 événements par mois minimum pour leurs employés.' }
            ]
          },
          {
            id: 'entreprises-garage',
            title: '🚗 Entreprises “Garage”',
            rules: [
              { title: 'Mise en fourrière', description: 'Interdiction de mettre en fourrière dans leur entreprise sans raison valable.' },
              { title: 'Dépannages', description: 'Les dépannages doivent uniquement se faire via les véhicules mis à disposition dans le garage entreprise ou via des véhicules personnels adaptés de type Yosemite.' }
            ]
          },
          {
            id: 'entreprises-service',
            title: '📠 Entreprises “Service”',
            rules: [
              { title: 'Agence Immobilière', description: 'L\'Agence Immobilière à l\'interdiction d\'employer un joueur dans l\'illégal.' },
              { title: 'Cabinets d\'avocat', description: 'Les cabinets d\'avocat se doivent de payer une taxe tout comme les entreprises commis d’office inclus dans le calcul.' },
              { title: 'Frontière Légal/Illégal', description: 'Préciser la barrière légale/illégale pour les avocats.' }
            ]
          },
          {
            id: 'taxes-impots',
            title: '⚜️TAXE/IMPÔTS☂️',
            rules: [
              { title: 'Les impôts', description: 'Le pourcentage de commission est déterminé par le gouvernement de Los Santos\n\nChaque semaine le fisc vérifie la comptabilité des entreprises pour prélever un certain taux (voir ci-dessous) sur le bénéfice de la semaine.\n\nLes impôts sont présents dans le but de pouvoir payer les entreprises publiques (Agent de L\'etat) : versement des salaires, nouveaux équipements.\n\nLes impôts servent aussi à effectuer des prêts au gouvernement pour des évènements, paies de leur employés, si impossibilité, ect...' }
            ]
          },
          {
            id: 'discord-entreprise',
            title: '🤖 DISCORD',
            rules: [
              { title: 'Visibilité Référents', description: 'Tous vos canaux doivent être visibles pour le rôle référent. Vous devez simplement accorder le droit de voir le salon et d\'écrire.\nC\'est également le cas pour vos tickets, où vous devez ajouter le rôle référent.' }
            ]
          },
          {
            id: 'entreprise-general',
            title: '📌 EN GÉNÉRAL',
            rules: [
              { title: 'Hiérarchie', description: 'Chaque entreprise est limitée à avoir un seul patron et deux Co-Patron pour maintenir une hiérarchie claire et éviter les conflits de leadership.' },
              { title: 'Légalité de la direction', description: 'Au sein de la direction, le patron et le co-patron doit impérativement opérer dans la légalité.' },
              { title: 'Quantité employé maximum', description: 'Micro entreprise: 20\nEntreprise (Non Farm): 40\nEntreprise (Farm): 40\nAgence immobilière : 10' }
            ]
          },
          {
            id: 'entreprise-patron',
            title: '👥 Patron',
            rules: [
              { title: 'Responsabilités', description: 'Le patron est responsable de son entreprise, et du comportement de ses employés quel que soit leur grade. Si un problème survient, il en sera le premier concerné.\n\nResponsabilité dans les recrutements de l’entreprise dans le cas où un salarié est recruté et devient un élément problématique pour l’entreprise l’employeur engage sa responsabilité en RP.\n\nIl a la possibilité de choisir son co-patron, cependant si celui-ci crée des problèmes au sein de l’entreprise, les référents ont l\'autorisation de le sanctionner pour mauvaise gestion de l’entreprise voire la lui retirer.\n\nIl lui est interdit d’imposer un âge minimum à avoir HRP pour rejoindre son entreprise.\n\nSi le patron se voit être mort RP, il perdra directement l’entreprise.\n\nLe patron peut faire des demandes de subventions auprès du gouvernement.\n\nTout patron doit payer une autorisation d’exploitation auprès de la mairie sur les territoires où il souhaite faire commerce. Si celle-ci n’est pas respectée, vous risquez des conséquences RP pouvant vous faire perdre votre entreprise.\n\nLe patron peut perdre son entreprise s’il est traduit en justice et jugé coupable des faits qui lui sont reprochés.\n\nÀ son départ, chaque patron s\'engage à rendre l\'entreprise avec son capital minimum de départ fourni lors de la reprise, soit 200 000 $ (ne concerne pas les micro entreprises qui commencent a 0 $).' },
              { title: 'Départ du poste', description: 'S’il souhaite quitter son poste :\n\nIl doit prévenir les référents de son souhait en amont afin qu’ils anticipent la reprise de l’entreprise. S’il quitte ou wipe sans prévenir il encourt de très grosses sanctions\n\nIl doit Terminer la semaine en cours jusqu’à la clôture de la comptabilité, versement des impôts et salaires\n\nIl n’a pas le droit de retirer trop d’argent du compte bancaire\n\nIl a interdiction de détruire les documents créés pour la bonne gestion de l’entreprise\n\nAttention : Si ces critères ne sont pas respectés il risque de grosses sanctions ainsi qu’un blacklist patronat' }
            ]
          },
          {
            id: 'entreprise-patron-referent',
            title: '👥 Patron X Référent',
            rules: [
              { title: 'Comportement', description: 'Le patron s’engage à avoir une attitude irréprochable et un dialogue régulier avec les référents entreprise. Tout comportement inadapté pourra être sanctionné selon la gravité.' },
              { title: 'Inactivité', description: 'Dans le cas d’une inactivité avérée de l’entreprise ou du patron, le gouvernement ou les référents entreprises (Staffs) se réservent le droit de changer de patron.' },
              { title: 'Absence ou sanctions', description: 'En cas d’absence ou de sanctions (ban), le patron doit prévenir les référents de son absence.' },
              { title: 'Communication', description: 'Ping les référents concernés par votre secteur (night, fast-food, farm,...) et éviter les pings personnels sauf si demandé par le référent lui même.\n\nRépondre uniquement en fil et non directement pour un meilleur suivi.' }
            ]
          },
          {
            id: 'entreprise-co-patron',
            title: '👥 Co Patron',
            rules: [
              { title: 'Départ', description: 'Au contraire du patron, le co-patron peut quitter l’entreprise à tout moment en avertissant son patron de sa décision.' },
              { title: 'Reprise', description: 'Lorsque le patron quitte son poste, s’il souhaite  reprendre l’entreprise, il a deux jours pour fournir un dossier auprès des référents afin de la récupérer avant que celle-ci ne soit mise sous dossier auprès des autres joueurs.' },
              { title: 'Responsabilité', description: 'En l’absence du patron, c’est lui qui dirige l’entreprise et se voit responsable des décisions prises et des conséquences que celà implique.' },
              { title: 'Accès', description: 'Il peut avoir l’accès au ticket de communication avec les référents entreprises.' }
            ]
          },
          {
            id: 'entreprise-sanctions',
            title: '⚠️ Le sanctionnable',
            rules: [
              { title: 'Inactivité', description: 'Dans le cas d\'une inactivité avérée d\'une entreprise ou d\'un Patron, le gouvernement ou le référent entreprise (staff) se réservent le droit de changer de patron.' },
              { title: 'Départ non signalé', description: 'Si un patron part/wipe sans prévenir les référents il sera sujet à un blacklist patronnât.' },
              { title: 'Confidentialité des factures', description: 'Il est interdit de connaitre le nom et prénom d\'un joueurs avec une facture' },
              { title: 'Revente à perte', description: 'Il est interdit de revendre un item moins cher que le prix fixé par le producteur initial sauf accord avec celui-ci. (Exemple : Un bouteille l\'alcool achetée 150$ au producteur ne peut pas être revendu ailleurs à 80$)' },
              { title: 'Force RP', description: 'Forcer l\'entrée d\'une entreprise quelle qu\'elle soit est similaire à du Force RP et donc sanctionnable HRP.' }
            ]
          },
          {
            id: 'entreprise-immobilier',
            title: '🏠 immobilier',
            rules: [
              { title: 'Processus d\'acquisition', description: 'Tout patron voulant avoir un bien en Entreprise devra être sur le discord immo et suivre ces démarches : \n\nOuvrir un ticket avec l\'agence immobilière\n\nD\'envoyer une photo de l\'endroit en question pour une validation staff ou patron de l\'agence immo ( photo de la porte et l\'endroit en question map).\n\nAprès validation vous pouvez ouvrir un ticket sur le discord de l\'agence immo en envoyant un screen de l\'accord des référents avec photo de l\'endroit et contacter un agent immo, lui dire de regarder votre ticket en cours pour qu\'il vous fasse le bien en question.' },
              { title: 'Cohérence', description: 'Les cohérences seront à observer via le ticket lié au patron entreprise pour savoir ce que vous pouvez prendre ou non pour votre entreprise en fonction de l\'endroit et la situation géographique de votre entreprise.' }
            ]
          }
        ]
    }
];


export const whitelistApplications: WhitelistApplication[] = [
    {
        id: 1,
        applicant: 'Jimmy "Wheels" Gaskett',
        discord: 'jimmyg#1234',
        age: 28,
        reason: 'Je cherche un serveur RP sérieux avec une communauté active. J\'ai entendu de très bonnes choses sur Outland et je veux un endroit pour développer mon personnage.',
        experience: '5+ ans d\'expérience en RP sur divers serveurs FiveM. J\'ai été flic, criminel et propriétaire d\'entreprise civile. Je comprends les règles et je privilégie l\'histoire plutôt que la victoire.',
        characterStory: 'Jimmy Gaskett est un ancien pilote de rue de Liberty City qui a déménagé à Los Santos pour échapper à son passé. C\'est un mécanicien et pilote doué, mais son tempérament le met souvent dans le pétrin. Il veut ouvrir son propre garage et rester dans le droit chemin, mais l\'attrait de la vie rapide est une tentation constante.',
        status: 'En attente',
    },
    {
        id: 2,
        applicant: 'coolguy123',
        discord: 'xxcoolguyxx#5678',
        age: 16,
        reason: 'je veux rejoindre et m\'amuser avec mes amis. j\'aime conduire vite et des trucs cools.',
        experience: 'j\'ai beaucoup joué à gta online. je suis bon au tir.',
        characterStory: 'mon personnage est un mec riche qui possède plein de supercars et c\'est le meilleur pilote de la ville. il est aussi un gangster et le chef d\'un gang.',
        status: 'En attente',
    }
];

const discordPlaceholder = 'https://discord.gg/ztvJVZU5FK';

export const organizations: Organization[] = [
  // Entreprises
  { id: 1, name: 'SASP', type: 'Entreprise', subType: 'Organisation Officielle', description: 'San Andreas State Police', recruiting: true, logoId: 'org-sasp', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 2, name: 'Dynasty', type: 'Entreprise', subType: 'Entreprise Légal', description: 'Entreprise de luxe et d\'immobilier.', recruiting: true, logoId: 'org-dynasty', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 3, name: 'LSCustom', type: 'Entreprise', subType: 'Entreprise Légal', description: 'Garage de customisation de véhicules.', recruiting: true, logoId: 'org-lsc', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 4, name: 'Bahamas', type: 'Entreprise', subType: 'Entreprise Légal', description: 'Club et bar de luxe.', recruiting: false, logoId: 'org-bahamas', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 5, name: 'Tequilala', type: 'Entreprise', subType: 'Entreprise Légal', description: 'Bar et lieu de divertissement.', recruiting: true, logoId: 'org-tequilala', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 6, name: 'Motorsport', type: 'Entreprise', subType: 'Entreprise Légal', description: 'Spécialiste de la course et des véhicules de sport.', recruiting: true, logoId: 'org-motorsport', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 7, name: 'KOI', type: 'Entreprise', subType: 'Entreprise Légal', description: 'Restaurant et club privé.', recruiting: false, logoId: 'org-koi', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 8, name: 'Weazel News', type: 'Entreprise', subType: 'Organisation Officielle', description: 'L\'agence de presse de San Andreas.', recruiting: false, logoId: 'org-weazel', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 9, name: 'Furious', type: 'Entreprise', subType: 'Entreprise Légal', description: 'Garage spécialisé dans la performance.', recruiting: true, logoId: 'org-furious', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 10, name: 'EMS', type: 'Entreprise', subType: 'Organisation Officielle', description: 'Emergency Medical Services.', recruiting: false, logoId: 'org-ems', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 11, name: 'LTD', type: 'Entreprise', subType: 'Entreprise Légal', description: 'Magasin de proximité.', recruiting: false, logoId: 'org-ltd', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 12, name: 'Hookah Kofee', type: 'Entreprise', subType: 'Entreprise Illégal', description: 'Façade pour des activités illicites.', recruiting: true, logoId: 'org-hookah', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 13, name: 'LTD Purple', type: 'Entreprise', subType: 'Entreprise Illégal', description: 'Façade pour des activités illicites.', recruiting: true, logoId: 'org-ltd-purple', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 14, name: 'Fast Food', type: 'Entreprise', subType: 'Entreprise Illégal', description: 'Façade pour des activités illicites.', recruiting: true, logoId: 'org-fastfood', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 15, name: 'Unicorn', type: 'Entreprise', subType: 'Entreprise Illégal', description: 'Club de strip-tease avec des dessous sombres.', recruiting: true, logoId: 'org-unicorn', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 16, name: 'Benny\'s', type: 'Entreprise', subType: 'Entreprise Illégal', description: 'Garage servant de façade à des opérations illégales.', recruiting: true, logoId: 'org-benny', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 17, name: 'Pawn Shop', type: 'Entreprise', subType: 'Entreprise Illégal', description: 'Prêteur sur gages pour objets de provenance douteuse.', recruiting: true, logoId: 'org-pawnshop', imageId: 'shop-car-1', discordUrl: discordPlaceholder },

  // Groupes Illégaux
  { id: 18, name: 'PGS', type: 'Groupe Illégal', subType: 'Gang Afro', description: 'Purple Gangsters.', recruiting: true, logoId: 'org-pgs', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 19, name: 'GFD', type: 'Groupe Illégal', subType: 'Gang Afro', description: 'Grove Street Families.', recruiting: true, logoId: 'org-gfd', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 20, name: 'South Bloody', type: 'Groupe Illégal', subType: 'Gang Afro', description: 'Gang de rue des quartiers sud.', recruiting: true, logoId: 'org-bloody', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 21, name: 'Blue Nation', type: 'Groupe Illégal', subType: 'Gang Afro', description: 'Gang rival des quartiers sud.', recruiting: false, logoId: 'org-blue', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 22, name: '21th BMurder', type: 'Groupe Illégal', subType: 'Gang Afro', description: 'Gang particulièrement violent.', recruiting: false, logoId: 'org-bmurder', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 23, name: 'Vagos', type: 'Groupe Illégal', subType: 'Gang Latino', description: 'Los Santos Vagos.', recruiting: false, logoId: 'org-vagos', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 24, name: 'Marabunta', type: 'Groupe Illégal', subType: 'Gang Latino', description: 'Marabunta Grande.', recruiting: false, logoId: 'org-marabunta', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 25, name: 'Aztecaz', type: 'Groupe Illégal', subType: 'Gang Latino', description: 'Varrios Los Aztecas.', recruiting: false, logoId: 'org-aztecas', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 26, name: '83th Buntos', type: 'Groupe Illégal', subType: 'Gang Latino', description: 'Gang de rue localisé.', recruiting: false, logoId: 'org-buntos', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 27, name: 'White Locos', type: 'Groupe Illégal', subType: 'Gang Latino', description: 'Gang de rue.', recruiting: false, logoId: 'org-locos', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 28, name: 'LOST MC', type: 'Groupe Illégal', subType: 'MC', description: 'The Lost Motorcycle Club.', recruiting: false, logoId: 'org-lost', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  { id: 29, name: 'Cartel Cayo', type: 'Groupe Illégal', subType: 'Cartel', description: 'Cartel de la drogue opérant depuis Cayo Perico.', recruiting: false, logoId: 'org-cartel', imageId: 'shop-car-1', discordUrl: discordPlaceholder },
  
  // Clubs / Activités
  { id: 30, name: 'Jet Ski', type: 'Club', description: 'Faites des vagues et profitez de la vitesse sur l\'eau.', recruiting: true, logoId: 'org-jetski', imageId: 'org-jetski', discordUrl: discordPlaceholder },
  { id: 31, name: 'Concours de bière', type: 'Club', description: 'Qui sera le dernier à tenir debout ?', recruiting: true, logoId: 'org-beer', imageId: 'org-beer', discordUrl: discordPlaceholder },
  { id: 32, name: 'Pêche', type: 'Club', description: 'Détendez-vous et attrapez les plus gros poissons.', recruiting: true, logoId: 'org-fishing', imageId: 'org-fishing', discordUrl: discordPlaceholder },
  { id: 33, name: 'Course de voiture', type: 'Club', description: 'Affrontez d\'autres pilotes dans des courses de rue.', recruiting: true, logoId: 'org-race', imageId: 'org-race', discordUrl: discordPlaceholder },
  { id: 34, name: 'Uno', type: 'Club', description: 'Des parties endiablées de Uno pour régler les comptes.', recruiting: true, logoId: 'org-uno', imageId: 'org-uno', discordUrl: discordPlaceholder },
  { id: 35, name: 'Laser Game', type: 'Club', description: 'Affrontez vos amis dans une arène futuriste.', recruiting: true, logoId: 'org-laser', imageId: 'org-laser', discordUrl: discordPlaceholder },
];


export const organizationPosts: OrganizationPost[] = [
  {
    id: 1,
    orgId: 1,
    author: 'Admin_Dev',
    avatarId: 'avatar-1',
    timestamp: 'Il y a 5 heures',
    content: 'Grande ouverture ce soir ! Venez faire customiser vos véhicules et profitez de 20% de réduction sur toutes les modifications.',
    likes: 55,
    imageUrl: 'https://picsum.photos/seed/lsc-post1/800/400',
    imageHint: 'garage interior',
    comments: sampleComments,
    role: 'Super Admin',
  },
  {
    id: 2,
    orgId: 3,
    author: 'El Jefe',
    avatarId: 'avatar-2',
    timestamp: 'Hier',
    content: 'Nouveau arrivage. Contactez-nous en privé pour les détails. Discrétion assurée.',
    likes: 89,
    comments: [],
    role: 'modérateur',
  },
  {
    id: 3,
    orgId: 1,
    author: 'Johnny_Ringo',
    avatarId: 'avatar-2',
    timestamp: 'Hier',
    content: 'Un grand merci à l\'équipe de LSC pour le travail incroyable sur ma nouvelle caisse !',
    imageUrl: 'https://picsum.photos/seed/lsc-post2/800/400',
    imageHint: 'custom car',
    likes: 32,
    comments: [],
    role: 'user',
  },
  {
    id: 4,
    orgId: 5,
    author: 'CarLover99',
    avatarId: 'avatar-3',
    timestamp: 'Il y a 2 jours',
    content: 'Rassemblement de voitures de sport ce vendredi à 21h au parking du casino. Venez nombreux !',
    likes: 112,
    comments: [],
    role: 'user',
  }
];

export const serverUpdates: UpdateCategory[] = [
  {
    id: 'server-updates',
    title: 'Mises à jour du serveur',
    posts: [
      {
        id: 'update-1',
        title: 'Nouveaux intérieurs de maisons',
        date: '2024-07-28',
        content: 'Nous avons ajouté 20 nouveaux intérieurs de maisons personnalisables. Rendez-vous à l\'agence immobilière pour les découvrir !'
      },
      {
        id: 'update-2',
        title: 'Optimisation des performances',
        date: '2024-07-25',
        content: 'Une mise à jour majeure a été déployée pour améliorer la fluidité et réduire les temps de chargement en ville.'
      }
    ]
  },
  {
    id: 'rules-updates',
    title: 'Mises à jour du règlement',
    posts: [
       {
        id: 'rule-update-1',
        title: 'Modification de la règle sur les braquages',
        date: '2024-07-27',
        content: 'La règle concernant les braquages de banque a été mise à jour. Le nombre minimum de policiers en ligne est maintenant de 5. Veuillez consulter la page des règles pour plus de détails.'
      }
    ]
  }
];

export const musicCategories: MusicCategory[] = [
  {
    id: 'lofi-hip-hop',
    title: 'Lofi Hip Hop',
    tracks: [
      { id: 1, title: 'Midnight Stroll', artist: 'Beat Provider', duration: 185, url: '/music/lofi-1.mp3', coverArtId: 'music-cover-1', likes: 120, comments: [] },
      { id: 2, title: 'City Dreams', artist: 'Chillhop Master', duration: 210, url: '', coverArtId: 'music-cover-2', likes: 256, comments: [] },
      { id: 3, title: 'Rainy Afternoons', artist: 'Lo-Fi Producer', duration: 195, url: '', coverArtId: 'music-cover-3', likes: 98, comments: [] },
    ]
  },
  {
    id: 'phonk',
    title: 'Phonk',
    tracks: [
      { id: 4, title: 'Drift King', artist: 'Phonk Lord', duration: 150, url: '', coverArtId: 'music-cover-4', likes: 540, comments: [] },
      { id: 5, 'title': 'Night Ride', artist: 'Bass Demon', duration: 165, url: '', coverArtId: 'music-cover-5', likes: 830, comments: [] },
    ]
  },
    {
    id: 'rap-fr',
    title: 'Rap FR',
    tracks: [
      { id: 6, title: 'Banlieue', artist: 'MC Français', duration: 220, url: '', coverArtId: 'music-cover-6', likes: 1200, comments: [] },
    ]
  },
  {
    id: 'rap-us',
    title: 'Rap US',
    tracks: [
        { id: 7, title: 'Exemple de Piste', artist: 'Artiste US', duration: 240, url: '/music/votre-fichier.mp3', coverArtId: 'music-cover-7', likes: 0, comments: [] },
    ]
  },
];


export const mockIntranetPosts: IntranetPost[] = [
  {
    id: 'mock-post-1',
    authorId: 'admin-id',
    authorName: 'Hana',
    authorAvatarUrl: 'https://images.unsplash.com/photo-1640960543409-dbe56ccc30e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYzNTU2MzU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    authorRole: 'Fondateur',
    content: 'Bienvenue sur le nouvel intranet d\'Outland ! C\'est ici que la magie opère. Partagez vos moments, vos créations et connectez-vous avec la communauté. Hâte de voir ce que vous allez publier !',
    createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    likes: ['user1', 'user2', 'user3'],
    commentCount: 2,
    imageUrl: 'https://images.unsplash.com/photo-1686011118759-35b5d00e66ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxndGElMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzYzNTYwMzY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'mock-post-2',
    authorId: 'player-id-1',
    authorName: 'Johnny_Ringo',
    authorAvatarUrl: 'https://images.unsplash.com/photo-1594616838951-c155f8d978a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYzNTU2MzU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    authorRole: 'Membre',
    content: 'Petite virée nocturne avec le nouveau bolide. Les sensations sont incroyables ! Quelqu\'un pour une course ?',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    likes: ['user1', 'admin-id'],
    commentCount: 0,
    videoUrl: 'https://www.youtube.com/embed/Ob-TuMuKJvQ?autoplay=1&mute=1&loop=1&playlist=Ob-TuMuKJvQ&controls=0&showinfo=0&autohide=1&modestbranding=1',
  },
   {
    id: 'mock-post-3',
    authorId: 'player-id-2',
    authorName: 'Axel_Bones',
    authorAvatarUrl: 'https://images.unsplash.com/photo-1623582854588-d60de57fa33f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYzNTU2MzU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    authorRole: 'Membre',
    content: 'Le Los Santos Customs fait vraiment des merveilles. Regardez cette peinture !',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    likes: [],
    commentCount: 0,
    imageUrl: 'https://picsum.photos/seed/lsc-post2/800/400',
  }
];

export const shopData: ShopCategory[] = [
  {
    id: 'immobilier',
    title: 'Immobilier',
    description: 'Devenez propriétaire à Los Santos. Trouvez la résidence de vos rêves.',
    imageId: 'shop-house-1',
    subCategories: [
      {
        id: 'villas',
        title: 'Villas',
        items: [
          { id: 'villa-1', name: 'Villa de Vinewood', price: '5,000,000 outcoin', priceEur: '50 €', description: 'Une villa luxueuse avec piscine et vue sur la ville.', imageId: 'shop-villa-1' },
          { id: 'villa-2', name: 'Manoir à Rockford Hills', price: '7,500,000 outcoin', priceEur: '75 €', description: 'Un manoir extravagant pour le citoyen le plus exigeant.', imageId: 'shop-villa-2' },
        ],
      },
      {
        id: 'maisons',
        title: 'Maisons',
        items: [
          { id: 'maison-1', name: 'Maison de Plage', price: '3,500,000 outcoin', priceEur: '35 €', description: 'Accès direct à la plage de Vespucci.', imageId: 'shop-house-1' },
        ],
      },
      {
        id: 'garages',
        title: 'Garages',
        items: [
           { id: 'garage-1', name: 'Grand Garage Central', price: '750,000 outcoin', priceEur: '10 €', description: 'Espace pour 10 véhicules en plein centre-ville.', imageId: 'shop-garage-1' },
        ]
      }
    ]
  },
  {
    id: 'vips',
    title: 'VIPs',
    description: 'Obtenez des avantages exclusifs et soutenez le serveur.',
    imageId: 'shop-vip-1',
    subCategories: [
       {
        id: 'abonnements',
        title: 'Abonnements',
        items: [
          { id: 'vip-1', name: 'VIP Niveau 1', price: '10 €', description: 'Accès prioritaire au serveur et bonus de départ.', imageId: 'shop-vip-1' },
          { id: 'vip-2', name: 'VIP Niveau 2', price: '20 €', description: 'Avantages du Niveau 1 + un véhicule exclusif.', imageId: 'shop-vip-2' },
          { id: 'vip-3', name: 'VIP Niveau 3', price: '35 €', description: 'Avantages du Niveau 2 + salaire doublé.', imageId: 'shop-vip-3' },
          { id: 'vip-4', name: 'VIP Niveau 4', price: '50 €', description: 'Tous les avantages + une propriété exclusive.', imageId: 'shop-vip-4' },
        ]
       }
    ],
  },
   {
    id: 'avantages',
    title: 'Avantages Uniques',
    description: 'Améliorez votre expérience de jeu avec ces bonus uniques.',
    imageId: 'shop-double-char',
     subCategories: [
       {
        id: 'personnage',
        title: 'Personnage',
        items: [
           { id: 'double-char', name: 'Double Personnage', price: '15 €', description: 'Débloquez un deuxième emplacement de personnage.', imageId: 'shop-double-char' },
        ],
       }
    ]
  },
  {
    id: 'vehicules',
    title: 'Véhicules Importés',
    description: 'Des véhicules uniques non disponibles chez les concessionnaires.',
    imageId: 'shop-car-1',
    subCategories: [
      {
        id: 'voitures',
        title: 'Voitures',
        items: [
          { id: 'voiture-1', name: 'Nero Custom', price: '200 outcoin', priceEur: '20 €', description: 'Une hypercar qui allie luxe et performance brute.', imageId: 'shop-car-1' },
          { id: 'voiture-2', name: 'Elegy Retro', price: '200 outcoin', priceEur: '20 €', description: 'Un classique du tuning, prêt pour la course de rue.', imageId: 'shop-car-elegy' },
          { id: 'voiture-3', name: 'Sultan RS', price: '200 outcoin', priceEur: '20 €', description: 'Une berline de rallye 4 portes, parfaite pour les braquages.', imageId: 'shop-car-sultan' },
          { id: 'voiture-4', name: 'Comet SR', price: '200 outcoin', priceEur: '20 €', description: 'Version de course d\'une icône sportive allemande.', imageId: 'shop-car-comet' },
          { id: 'voiture-5', name: 'Itali GTO', price: '200 outcoin', priceEur: '20 €', description: 'Une sportive italienne au design agressif et aux performances redoutables.', imageId: 'shop-car-itali' },
          { id: 'voiture-6', name: 'Pariah', price: '200 outcoin', priceEur: '20 €', description: 'L\'une des voitures de sport les plus rapides de sa catégorie.', imageId: 'shop-car-pariah' },
        ]
      },
       {
        id: 'motos',
        title: 'Motos',
        items: [
          { id: 'moto-1', name: 'Shotaro', price: '200 outcoin', priceEur: '20 €', description: 'Une moto futuriste tout droit sortie d\'un film de science-fiction.', imageId: 'shop-moto-shotaro' },
          { id: 'moto-2', name: 'Hakuchou Drag', price: '200 outcoin', priceEur: '20 €', description: 'Conçue pour une seule chose : l\'accélération en ligne droite.', imageId: 'shop-moto-hakuchou' },
        ]
      },
      {
        id: 'helicos',
        title: 'Hélicoptères',
        items: [
           { id: 'helico-1', name: 'Volatus', price: '500 outcoin', priceEur: '70 €', description: 'Un hélicoptère de luxe pour voyager avec style et rapidité.', imageId: 'shop-helico-1' },
        ]
      },
      {
        id: 'bateaux',
        title: 'Bateaux',
        items: [
           { id: 'bateau-1', name: 'Toro', price: 'En cours', description: 'Un hors-bord de luxe, bientôt disponible.', imageId: 'shop-boat-1' },
        ]
      }
    ],
  },
];

    

    

    

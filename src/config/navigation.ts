import type { NavigationLinks, NavigationMenu } from '@/config/types/navigation.types';
import { routes } from '@/config/routes';

const topLinks: NavigationLinks = {   
  inicio: { 
    label: "Inicio",
    route: routes.inicio },
};

const desktopPrimaryLinks: NavigationMenu = {  
  inicio: { 
    label: "Inicio",
    route: routes.inicio },
};

const mobilePrimaryLinks: NavigationMenu = {
  inicio: { 
    label: "Inicio",
    route: routes.inicio },
};

const bottomLinks: NavigationLinks = {   
  inicio: { 
    label: "Inicio",
    route: routes.inicio }, 
};

export const navigation = {  
    top: topLinks,
    header: {
        desktopPrimary: desktopPrimaryLinks,
        mobilePrimary: mobilePrimaryLinks,
    },
    footer: {},
    bottom: bottomLinks,
    
} as const;

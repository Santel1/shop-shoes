export interface MenuItem {
  id: string;
  text: string;
  href: string;
  subMenu?: SubMenuItem[];
}

export interface SubMenuItem {
  id: string;
  text: string;
  href: string;
}

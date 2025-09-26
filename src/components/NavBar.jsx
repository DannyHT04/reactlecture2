import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export const NavBar = () => {
  return (
    <>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            {/* <NavigationMenuTrigger>Item One</NavigationMenuTrigger> */}
            {/* <NavigationMenuContent> */}
              <NavigationMenuLink href="/">Home</NavigationMenuLink>
            {/* </NavigationMenuContent> */}
          </NavigationMenuItem>
           <NavigationMenuItem>
            {/* <NavigationMenuTrigger>Item One</NavigationMenuTrigger> */}
            {/* <NavigationMenuContent> */}
              <NavigationMenuLink href="/RNG">RNG</NavigationMenuLink>
            {/* </NavigationMenuContent> */}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
};

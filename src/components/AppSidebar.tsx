import { Home, Sofa, Bed, ChefHat, Lamp, Bath, Star, Tag, Truck, Phone } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { motion } from "framer-motion";

const categories = [
  { title: "Inicio", url: "#", icon: Home },
  { title: "Sala", url: "#", icon: Sofa },
  { title: "Dormitorio", url: "#", icon: Bed },
  { title: "Cocina", url: "#", icon: ChefHat },
  { title: "Iluminación", url: "#", icon: Lamp },
  { title: "Baño", url: "#", icon: Bath },
];

const services = [
  { title: "Ofertas", url: "#", icon: Tag },
  { title: "Más Vendidos", url: "#", icon: Star },
  { title: "Envío Gratis", url: "#", icon: Truck },
  { title: "Contacto", url: "#", icon: Phone },
];

export function AppSidebar() {
  console.log("AppSidebar component rendered");

  return (
    <Sidebar className="border-r border-slate-200">
      <SidebarHeader className="p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-lg font-semibold text-slate-800">Categorías</h2>
          <p className="text-sm text-slate-500 mt-1">Encuentra lo que buscas</p>
        </motion.div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-600 font-medium">
            Productos
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {categories.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <a 
                        href={item.url}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors group"
                      >
                        <item.icon className="w-5 h-5 text-slate-600 group-hover:text-slate-800 transition-colors" />
                        <span className="text-slate-700 group-hover:text-slate-900 transition-colors">
                          {item.title}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </motion.div>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-600 font-medium">
            Servicios
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {services.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: (categories.length + index) * 0.1 }}
                >
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <a 
                        href={item.url}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors group"
                      >
                        <item.icon className="w-5 h-5 text-slate-600 group-hover:text-slate-800 transition-colors" />
                        <span className="text-slate-700 group-hover:text-slate-900 transition-colors">
                          {item.title}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </motion.div>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-center text-sm text-slate-500"
        >
          <p>© 2024 ModernHome</p>
          <p>Muebles de calidad</p>
        </motion.div>
      </SidebarFooter>
    </Sidebar>
  );
}
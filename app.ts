import app from "ags/gtk4/app"
import { Astal, Gtk, Gdk } from "ags/gtk4"

import my_Bar from "./status_bar/widget/my_bar";
import player_popup from "./player_popup/widget/player_popup";
import volume_bar from "./volume_player/componentes/volume_bar";
import side_bar from "./control_center/widget/side_bar";
import { Notifications_controller } from "./control_center/widget/controllers/notifications_controller";


const sleep = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

app.start({
    instanceName: "global_interface",
    css: "./style/style.css", // Un seul fichier CSS central
    requestHandler(request, res) {
        res("ok");
    },
    main() {
        // Astal gère les 3 fenêtres simultanément dans le même processus Wayland
        app.add_window(my_Bar(1,[1,2,3,4,5,6,7,8,9]) as Astal.Window);
        app.add_window(my_Bar(0,[10,11,12,13,14,15,16,17,18])as Astal.Window);
        app.add_window(player_popup(0) as Astal.Window);
        app.add_window(player_popup(1) as Astal.Window);
        app.add_window(volume_bar() as Astal.Window);
        // app.add_window(side_bar(0) as Astal.Window)
        // app.add_window(side_bar(1) as Astal.Window)

        // Gestion des notifications 
        // initNotifications()
        const nc = new Notifications_controller()
        // nc.view.pile_visual.set_size_request(300, -1);
        app.add_window(side_bar(1,nc.view.pile_visual)as Astal.Window)
        // app.add_window(side_bar(0,nc.view.pile_visual)as Astal.Window)
        // console.log(nc.map_notifications)
    }
});
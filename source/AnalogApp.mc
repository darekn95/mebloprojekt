import Toybox.Application;
import Toybox.Lang;
import Toybox.WatchUi;

class AnalogApp extends Application.AppBase {
    function initialize() {
        AppBase.initialize();
    }

    function getInitialView() as [Views] or [Views, InputDelegates] {
        return [new AnalogView()];
    }

    // Menu na zegarku: przytrzymaj tarcze i wybierz Dostosuj.
    function getSettingsView() as [Views] or [Views, InputDelegates] or Null {
        var menu = new WatchUi.Menu2({:title => "Tarcza"});
        menu.addItem(new WatchUi.ToggleMenuItem("Kroki, bateria, 24h", null, "full",
            Application.Properties.getValue("full") as Boolean, null));
        menu.addItem(new WatchUi.ToggleMenuItem("Czerwony sekundnik", null, "red",
            Application.Properties.getValue("red") as Boolean, null));
        return [menu, new AnalogMenuDelegate()];
    }
}

class AnalogMenuDelegate extends WatchUi.Menu2InputDelegate {
    function initialize() {
        Menu2InputDelegate.initialize();
    }

    function onSelect(item as MenuItem) as Void {
        if (item instanceof WatchUi.ToggleMenuItem) {
            Application.Properties.setValue(item.getId() as String, item.isEnabled());
        }
    }
}

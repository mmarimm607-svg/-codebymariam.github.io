import com.sun.net.httpserver.SimpleFileServer;
import java.net.*;
import java.nio.file.*;
import java.awt.Desktop;

public class Main {
    public static void main(String[] args) throws Exception {
        Path root = Path.of("").toAbsolutePath();
        if (root.endsWith("src")) root = root.getParent();
        if (!Files.isRegularFile(root.resolve("index.html")))
            throw new IllegalStateException("Startseite fehlt in " + root);

        var address = InetAddress.getByName("127.0.0.1");
        com.sun.net.httpserver.HttpServer server;
        try {
            server = start(address, 8787, root);
        } catch (java.io.UncheckedIOException busy) {
            if (!(busy.getCause() instanceof BindException)) throw busy;
            server = start(address, 0, root);
        }
        URI url = URI.create("http://127.0.0.1:" + server.getAddress().getPort() + "/index.html");
        System.out.println("Deine Website läuft. Zum Öffnen hier klicken:");
        System.out.println(url);
        System.out.println("Zum Beenden in IntelliJ auf Stopp klicken.");
        if (args.length == 0) {
            try {
                Desktop.getDesktop().browse(url);
            } catch (Exception e) {
                System.out.println("Bitte den Link oben anklicken.");
            }
        }
    }

    private static com.sun.net.httpserver.HttpServer start(InetAddress host, int port, Path root) throws Exception {
        var server = SimpleFileServer.createFileServer(new InetSocketAddress(host, port),
            root, SimpleFileServer.OutputLevel.NONE);
        server.start();
        return server;
    }
}

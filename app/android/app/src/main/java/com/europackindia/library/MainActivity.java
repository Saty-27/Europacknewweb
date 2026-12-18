package com.europackindia.library;

import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.webkit.URLUtil;
import android.widget.Toast;

import androidx.browser.customtabs.CustomTabsIntent;

import com.getcapacitor.BridgeActivity;

/**
 * The library hands the browser two kinds of link: something to read on screen
 * (a PDF, a converted deck, an image) and something to keep (a file or a zip).
 * A desktop browser tells those apart by itself. Android's WebView cannot — it
 * renders neither, and simply refuses anything it does not understand, which is
 * why a tap on View or Download did nothing at all in a plain shell.
 *
 * So both land here instead. Whatever can be read goes to a Custom Tab, which
 * is Chrome's own viewer with its zoom, search and print, opened on top of the
 * app and closed straight back into it. Everything else goes to the system
 * downloader, so it lands in Downloads with a notification like any other file.
 */
public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Null on a phone with no usable WebView, where the base activity shows
        // its own "no webview" screen and gives up before building the bridge.
        if (getBridge() == null || getBridge().getWebView() == null) return;

        getBridge()
            .getWebView()
            .setDownloadListener((url, userAgent, contentDisposition, mimeType, contentLength) ->
                handle(url, contentDisposition, mimeType)
            );
    }

    private void handle(String url, String contentDisposition, String mimeType) {
        if (url == null || !(url.startsWith("http://") || url.startsWith("https://"))) return;

        if (isReadable(contentDisposition, mimeType)) {
            view(url);
        } else {
            save(url, contentDisposition, mimeType);
        }
    }

    /**
     * Readable means: the server did not mark it as an attachment, and it is a
     * type a browser shows rather than saves. The library marks every genuine
     * download `attachment` when it mints the link, so that is the first and
     * most reliable thing to go by.
     */
    private boolean isReadable(String contentDisposition, String mimeType) {
        if (contentDisposition != null && contentDisposition.toLowerCase().contains("attachment")) {
            return false;
        }
        if (mimeType == null) return false;

        String type = mimeType.toLowerCase();
        return type.startsWith("application/pdf")
            || type.startsWith("image/")
            || type.startsWith("video/")
            || type.startsWith("audio/")
            || type.startsWith("text/plain");
    }

    /** Chrome's viewer, on top of the app rather than instead of it. */
    private void view(String url) {
        Uri uri = Uri.parse(url);
        try {
            new CustomTabsIntent.Builder()
                .setShowTitle(true)
                .setUrlBarHidingEnabled(true)
                .build()
                .launchUrl(this, uri);
        } catch (ActivityNotFoundException noCustomTabs) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (ActivityNotFoundException noBrowser) {
                Toast.makeText(this, "No app on this phone can open that file", Toast.LENGTH_LONG).show();
            }
        }
    }

    /** The system downloader: Downloads folder, progress notification, resumable. */
    private void save(String url, String contentDisposition, String mimeType) {
        String name = URLUtil.guessFileName(url, contentDisposition, mimeType);

        try {
            DownloadManager.Request request = new DownloadManager.Request(Uri.parse(url));
            request.setTitle(name);
            request.setDescription("Europack Library");
            request.setMimeType(mimeType);
            request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name);
            request.allowScanningByMediaScanner();

            DownloadManager manager = (DownloadManager) getSystemService(Context.DOWNLOAD_SERVICE);
            if (manager == null) throw new IllegalStateException("no download service");
            manager.enqueue(request);

            Toast.makeText(this, "Downloading " + name, Toast.LENGTH_SHORT).show();
        } catch (Exception e) {
            // Rather than fail silently, let the browser have it: the links are
            // signed and need no session, so they work anywhere.
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
            } catch (ActivityNotFoundException noBrowser) {
                Toast.makeText(this, "Could not download " + name, Toast.LENGTH_LONG).show();
            }
        }
    }
}

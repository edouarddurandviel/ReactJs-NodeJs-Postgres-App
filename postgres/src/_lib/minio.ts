
import config from "@src/_config/config";
import { Client } from "minio";

let client: Client;

export default {
    sync: () => {
        if (client) return client;

            const minio = new Client({
                endPoint: config.minio.endPoint!,
                port: Number(config.minio.port),
                accessKey: config.minio.accessKey!,
                secretKey: config.minio.secretKey!,
                useSSL: false
            });

            const bucket = config.minio.bucket!;

            const exists = minio.bucketExists(bucket);

            if (!exists) {
                 minio.makeBucket(bucket);
            }

            client = minio;

            return minio;
       
    },

    instance: () => {
        if (!client) {
            return client;
        }

        return client;
    }
};


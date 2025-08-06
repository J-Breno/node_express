import { Connection, createConnection, getConnectionOptions } from "typeorm";

export default async(host = "172.20.222.150"): Promise<Connection> => {
    const defaultOptions = await getConnectionOptions();

    return createConnection(
        Object.assign(defaultOptions, {
            host,
        })
    )
}
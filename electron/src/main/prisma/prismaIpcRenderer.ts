/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { IpcMainInvokeEvent } from 'electron';

// App is deprecated and the database has been taken down: never attempt to
// connect. Always resolve with an empty result.
export const handleIpcPrismaCalls = async (
    _event: IpcMainInvokeEvent,
    ..._args: any[]
): Promise<any> => [];

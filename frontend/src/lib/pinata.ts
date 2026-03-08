import axios from 'axios';

const PINATA_JWT = import.meta.env.VITE_PINATA_JWT as string;
const PINATA_UPLOAD_URL = 'https://api.pinata.cloud/pinning/pinFileToIPFS';

/**
 * Uploads a file to IPFS via the Pinata REST API.
 * @returns The IPFS CID (content identifier)
 */
export async function uploadToPinata(file: File): Promise<string> {
    if (!PINATA_JWT || PINATA_JWT === 'YOUR_PINATA_JWT_HERE') {
        throw new Error('VITE_PINATA_JWT is not configured. Please add your Pinata JWT to frontend/.env');
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append(
        'pinataMetadata',
        JSON.stringify({ name: file.name })
    );
    formData.append(
        'pinataOptions',
        JSON.stringify({ cidVersion: 1 })
    );

    const response = await axios.post<{ IpfsHash: string }>(PINATA_UPLOAD_URL, formData, {
        headers: {
            Authorization: `Bearer ${PINATA_JWT}`,
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data.IpfsHash;
}

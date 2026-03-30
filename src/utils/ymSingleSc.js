export const ymSingleSc = ({ text }) => {
    let scKey = text.trim().toUpperCase()

    if (scKey) {
        scKey = scKey.split('/').pop()
    }

    if (scKey.includes('ID=')) {
        scKey = scKey.split('ID=').pop()
    }

    if (scKey.includes('SC=')) {
        scKey = scKey.split('SC=').pop()
    }

    if (scKey.includes('SOCKETCODE=')) {
        scKey = scKey.split('SOCKETCODE=').pop()
    }

    return scKey
}

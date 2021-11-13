export class Webhook {
    constructor() {
        this.webhhooks = {
            developer: "https://discord.com/api/webhooks/908932551794638899/QQz8HP3HU-cz4DzNhzEDStUyRpgIA9pM-3636LgegwkcSBtK41mdhNJs1MlgVPolC8p_",
            support: "https://discord.com/api/webhooks/908932865729904670/VjLgSoEWSyVUlM1AGivcucXv8Gvj3IVZS9Y9oFGcDxAge8tWAmoE4E-3aicCRzSbYws9",
            supervisor: "https://discord.com/api/webhooks/908932774449258586/O5oNqzCcDEFcaV-K7_PLSPG8lmHzu0DgewPI28FsshSD8PCiW0RM8V1-n8-KmmOqaP_M",
            moderator: "https://discord.com/api/webhooks/908933132714139659/4g7O9lkW5gsz3VffxAUQdL7ON5KYli0le-WqzG0NkYDBxtfq4e7EdMfXNlhHKIXAh5Xt",
            marketing: "https://discord.com/api/webhooks/908933334141394954/jAxj-gC-vfyoGlQjWtxdO5qTXjMEsVmfhPhNElvg_ovx034URBgami3VA_gUH9I5qPxN",
            partnership: "https://discord.com/api/webhooks/908933431914819604/RrHesEaSUOVw9YVu1Xb1hlgIyUreuNvPE3xgRdsQa3NFBPhjVEo7xNyRu0499lj1utof",
            DSA: "https://discord.com/api/webhooks/908933518887878716/U5XAZVMTsJScCLXxezkeXgb6b6b9lnKJUskrV05UmQfiE9w1NtG1We-wd6sMZFf6odZ9"
        };
    };

    sendDeveloper(data) {
        const message = {
            "content": data.toString()
        };

        fetch(this.webhhooks.developer, {
            "method": "POST",
            "headers": {
                "content-type": "application/json"
            },
            "body": JSON.stringify(message)
        });
    };

    sendSupport(data) {
        const message = {
            "content": data
        };

        fetch(this.webhhooks.support, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(message)
        });
    }

    sendSupervisor(data) {
        const message = {
            "content": data
        };

        fetch(this.webhhooks.supervisor, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(message)
        });
    }

    sendModerator(data) {
        const message = {
            "content": data
        };

        fetch(this.webhhooks.moderator, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(message)
        });
    }

    sendMarketing(data) {
        const message = {
            "content": data
        };

        fetch(this.webhhooks.marketing, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(message)
        });
    }

    sendPartnership(data) {
        const message = {
            "content": data
        };

        fetch(this.webhhooks.partnership, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(message)
        });
    }

    sendDSA(data) {
        const message = {
            "content": data
        };

        fetch(this.webhhooks.DSA, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(message)
        });
    };
};
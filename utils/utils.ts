import { Mode } from "@/types/types";
import { createTheme } from "@mui/material/styles";

const validateUrl = (url: string) => {
    const pattern = new RegExp(
        "^(https?:\\/\\/)?" + // protocol
            "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name and extension
            "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
            "(\\:\\d+)?" + // port
            "(\\/[-a-z\\d%_.~+]*)*" + // path
            "(\\?[;&amp;a-z\\d%_.~+=-]*)?" + // query string
            "(\\#[-a-z\\d_]*)?$",
        "i"
    ); // fragment locator
    return !!pattern.test(url);
};

const validateUrls = (urls: string) => {
    return urls.split("\n").every((url) => validateUrl(url.trim()));
};

export const isError = (url: string) => {
    return url.length > 0 && !validateUrls(url);
};

export const selectStyles = {
    control: (base: any, state: any) => ({
        ...base,
        backgroundColor: "var(--quaternary)",
        color: "var(--secondary)",
        borderColor: state.isFocused ? "var(--primary)" : "var(--secondary)",
        boxShadow: null,
        maxHeight: "6rem",
        overflowY: "auto",
        "&:hover": {
            borderColor: "var(--mui1)",
        },
        "&::-webkit-scrollbar": {
            width: "10px",
        },
        "&::-webkit-scrollbar-track": {
            background: "var(--tertiary)",
            borderRadius: "0px 3px 3px 0px",
        },
        "&::-webkit-scrollbar-thumb": {
            background: "var(--quinary)",
            borderRadius: "0px 3px 3px 0px",
        },
    }),
    indicatorsContainer: (base: any) => ({
        ...base,
        "& svg": {
            color: "var(--secondary)",
        },
        "& span": {
            backgroundColor: "var(--secondary)",
        },
    }),
    multiValue: (base: any, state: any) => ({
        ...base,
        maxWidth: "100%",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        color: "var(--quaternary)",
        backgroundColor: "var(--secondary)",
    }),
    singleValue: (base: any, state: any) => ({
        ...base,
        margin: "0 auto",
        padding: "0.3rem 1rem",
        color: "var(--quaternary)",
        backgroundColor: "var(--secondary)",
        borderRadius: "3px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
    }),
    multiValueLabel: (styles: any) => ({
        ...styles,
        color: "var(--mui1)",
    }),
    multiValueRemove: (provided: any) => ({
        ...provided,
        ":hover": {
            backgroundColor: "var(--tertiary)",
            color: "white",
        },
    }),
    placeholder: (provided: any) => ({
        ...provided,
        color: "var(--mui2)",
    }),
    menu: (provided: any) => ({
        ...provided,
        zIndex: 10,
        backgroundColor: "var(--quaternary)",
    }),
    menuList: (provided: any) => ({
        ...provided,
        "&::-webkit-scrollbar": {
            width: "10px",
        },
        "&::-webkit-scrollbar-track": {
            background: "var(--tertiary)",
            borderRadius: "0px 3px 3px 0px",
        },
        "&::-webkit-scrollbar-thumb": {
            background: "var(--quinary)",
            borderRadius: "0px 3px 3px 0px",
        },
    }),
    noOptionsMessage: (provided: any) => ({
        ...provided,
        color: "var(--quinary)",
    }),
};

export const darkTheme = createTheme({
    components: {
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "var(--primary)",
                    },
                    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
                        borderColor: "red",
                    },
                },
            },
        },
        MuiFormLabel: {
            styleOverrides: {
                root: {
                    "&.Mui-focused": {
                        color: "var(--primary)",
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    backgroundColor: "var(--tertiary)",
                    color: "var(--quaternary)",
                    "&:hover": {
                        backgroundColor: "var(--secondary)",
                    },
                },
            },
        },
    },
});

export const getWidth = (mode: Mode) => {
    switch (mode) {
        case "long":
            return "50%";
        case "superlong":
            return "33%";
        default:
            return "100%";
    }
};

export const getRowWidth = (mode: Mode) => {
    switch (mode) {
        case "long":
            return "50%";
        case "superlong":
            return "33%";
    }
};

export const getListWidth = (mode: Mode) => {
    switch (mode) {
        case "long":
            return "50%";
        case "superlong":
            return "33%";
    }
};

export const shouldShowList = (length: number, isEditing: boolean) => {
    return length > 1 || (length === 1 && !isEditing);
};

export const getThankYouMessage = (contributions: number) => {
    let wiadomosc = "Twoja kontrybucja zostanie niedługo przeanalizowana. ";
    if (contributions >= 100) {
        wiadomosc += `Dzięki, super.`;
    } else if (contributions >= 20) {
        wiadomosc += `Twoja niezrównana kontrybucja pozostawiła niezatarte piętno na naszej społeczności, znalezienie właściwych słów, by wyrazić naszą ogromną wdzięczność, stanowi wyzwanie. 🌟 Twoje poświęcenie to puls naszej wspólnoty, jesteśmy autentycznie poruszeni obfitością czasu, talentu i pasji, którym bezinteresownie podzieliłeś się z nami. Twój wpływ sięga daleko poza pomiar, i czujemy się naprawdę szczęśliwi, podążając tą drogą razem z Tobą. Dziękujemy, z najgłębszych zakamarków naszych serc, za rozświetlenie naszej przestrzeni swoim promiennym duchem, napełnienie jej ciepłem i dodanie warstw głębokiego znaczenia. Twoja bezgraniczna hojność stanowi fundament niezwykłej społeczności, którą razem budujemy. Z serdeczną i niezachwianą wdzięcznością, dziękujemy, dziękujemy, dziękujemy!`;
    } else if (contributions >= 10) {
        wiadomosc += `Słowa ledwie wyrażają naszą wdzięczność za nadzwyczajny wkład, jaki wniosłeś. 🌟 Twoje poświęcenie to bicie serca naszej społeczności, głęboko dziękujemy za czas, talent i pasję, którymi podzieliłeś się z nami. Twój wpływ przekracza wszelkie miary, i czujemy się błogosławieni, mając Cię w tym wspólnym świecie. Dziękujemy z głębi serca za uczynienie naszej przestrzeni jaśniejszą, cieplejszą i bardziej znaczącą. Twoja hojność stanowi fundament niezwykłej społeczności, którą wspólnie budujemy. Dziękujemy, dziękujemy, dziękujemy!`;
    } else if (contributions >= 5) {
        wiadomosc += `Głęboka wdzięczność za Twoją niesamowitą kontrybucję! 🌟 Twoje poświęcenie i hojność rzucają jasne światło na naszą społeczność. Dziękujemy za dzielenie się swoim talentem i wzbogacenie naszej przestrzeni. Jesteśmy szczerze wdzięczni za Twój znaczący wpływ. Razem tworzymy coś naprawdę wyjątkowego. Dziękujemy jeszcze raz, że jesteś nieodłączną częścią naszej podróży!`;
    } else if (contributions >= 1) {
        wiadomosc += `Dziękujemy za Twoją cenną kontrybucję! 🌟 Twoje zaangażowanie stanowi znaczącą różnicę, i szczerze doceniamy Twój wysiłek w uczynienie naszej społeczności jeszcze lepszą. Razem budujemy coś niesamowitego. Jeszcze raz dzięki, że jesteś jego częścią!`;
    } else {
        wiadomosc += `Twoja kontrybucja jest serdecznie doceniana – dziękujemy za wzbogacenie naszej społeczności! 🌟`;
    }
    return wiadomosc;
};

export const extractUsernameFromGithubUrl = (url: string) => {
    const regex = /github.com\/(.+?)(\/|$)/;
    const match = url.match(regex);
    if (match) {
        return match[1];
    }
};

export const parseSource = (source: string): { title: string; url: string } => {
    const githubName = extractUsernameFromGithubUrl(source);
    const regex = /\[(.*?)\]\((.*?)\)/;
    const matches = source.match(regex);
    if (matches) {
        const [, title, url] = matches;
        if (githubName) {
            return { title: `${githubName} - ${title}`, url };
        }
        return { title, url };
    }
    if (githubName) {
        return { title: githubName, url: source };
    }
    return { title: source, url: source };
};

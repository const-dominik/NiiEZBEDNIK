import { DbCourse } from "@/types/types";
import { Dispatch, SetStateAction, useState } from "react";
import Select, { ActionMeta, SingleValue } from "react-select";
import { CategoryOption } from "@/types/types";
import { selectStyles } from "@/utils/utils";

const PickCategory = ({
    course,
    setSelected,
    selected,
}: {
    course: DbCourse;
    setSelected: Dispatch<SetStateAction<CategoryOption>>;
    selected: CategoryOption;
}) => {
    const onChange = (option: CategoryOption | null) => {
        if (option) {
            setSelected(option);
        }
    };

    const getOptions = () => [
        { label: "githuby", value: "githuby" },
        ...Object.keys(course.subroutes).map((subroute) => ({
            label: subroute,
            value: subroute,
        })),
    ];

    return (
        <Select
            options={getOptions()}
            styles={selectStyles}
            value={selected}
            onChange={onChange}
            noOptionsMessage={() => "Brak opcji"}
        />
    );
};

export default PickCategory;

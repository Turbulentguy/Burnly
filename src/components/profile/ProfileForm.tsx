import React, { useState } from "react";
import "../../app/app/profile/page.css";
import { useProfile } from "../../hooks/useProfile.ts";
import { createProfile, type CreateProfileError } from "../../app/api/profile/route.ts";

function ProfileForm() {
    type CreateProfileErrors = {
        sex?: string,
        birth_date?: string,
        weight_kg?: string,
        height_cm?: string,
        default_activity?: string
    };

    const { userProfileForm, setUserProfileForm } = useProfile();
    const [createProfileErrors, setCreateProfileErrors] = useState<CreateProfileErrors>({});
    const birthDateInfo = calculateAge(userProfileForm.birth_date);
    const monthName = {
        "มกราคม": "1",
        "กุมภาพันธ์": "2",
        "มีนาคม": "3",
        "เมษายน": "4",
        "พฤษภาคม": "5",
        "มิถุนายน": "6",
        "กรกฎาคม": "7",
        "สิงหาคม": "8",
        "กันยายน": "9",
        "ตุลาคม": "10",
        "พฤศจิกายน": "11",
        "ธันวาคม": "12"
    };

    const [isLoading, setIsLoading] = useState(false);
    const [isComplete, setIsComplete] = useState(false);

    function calculateAge(birthDate: string) {
        if (!birthDate) return null;

        const [year, month, day] = birthDate.split("-").map(Number);
        const today = new Date();

        let age = today.getFullYear() - year;

        if (
            today.getMonth() + 1 < month ||
            (today.getMonth() + 1 === month && today.getDate() < day)
        ) {
            age--;
        }

        return {
            "age": age,
            "year": year,
            "month": month, 
            "day": day
        };
    }

    function handleProfileChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = event.target;

        setUserProfileForm((previousForm) => ({
            ...previousForm,
            [name]: value
        }));

        setCreateProfileErrors((previousError) => ({
            ...previousError,
            [name]: undefined
        }));
    }

    async function handleProfileSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setIsLoading(true);
        setCreateProfileErrors({});

        try {
            await createProfile(userProfileForm);
            setIsComplete(true);
        } catch (error) {
            if (error instanceof Error) {
                const createProfileAPIError = error as CreateProfileError;
                setCreateProfileErrors(createProfileAPIError.errors ?? {});
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form 
            className="profile-settings-form-container"
            onSubmit={handleProfileSubmit}
        >
            <p className="profile-settings-form-title">
                ตั้งค่าโปรไฟล์ของคุณ
            </p>
            <p className="profile-settings-form-genders-title">
                เพศ (ใช้ในสูตรคำนวณ BMR)
            </p>
            <div className="profile-settings-form-genders-selection-container">
                <button 
                    type="button"
                    className={`
                        profile-settings-form-genders-selection-male
                        ${userProfileForm.sex === "Male" ? "active" : ""}
                        ${createProfileErrors.sex ? "error" : ""}
                    `}
                    onClick={() => {
                        setUserProfileForm(previousForm => ({
                            ...previousForm,
                            sex: "Male"
                        }));

                        setCreateProfileErrors(previousErrors => ({
                            ...previousErrors,
                            sex: undefined
                        }));
                    }}
                >
                    ชาย
                </button>
                <button 
                    type="button"
                    className={`
                        profile-settings-form-genders-selection-female 
                        ${userProfileForm.sex === "Female" ? "active" : ""}
                        ${createProfileErrors.sex ? "error" : ""}
                    `}
                    onClick={() => {
                        setUserProfileForm((previousForm) => ({
                            ...previousForm,
                            sex: "Female"
                        }));
                        
                        setCreateProfileErrors(previousErrors => ({
                            ...previousErrors,
                            sex: undefined
                        }));
                    }}
                >
                    หญิง
                </button>
            </div>
            {
                createProfileErrors.sex && (
                    <p className="profile-settings-form-genders-selection-error">
                        ! กรุณาเลือกเพศ
                    </p>
                )
            }
            <p className="profile-settings-form-birth-date-title">
                วันเกิด
            </p>
            <input 
                type="date" 
                name="birth_date"
                value={userProfileForm.birth_date}
                max={new Date().toISOString().split("T")[0]}
                onChange={handleProfileChange}
                className={`
                    profile-settings-form-birth-date-input
                    ${createProfileErrors.birth_date ? "error" : ""}
                `}
            />
            <p className="profile-settings-form-birth-date-description">
                {createProfileErrors.birth_date ? (
                        <span className="profile-settings-form-birth-date-error">
                            ! กรุณาระบุวันเกิด
                        </span>
                    ) : birthDateInfo ? (
                    <>
                        เลือกแล้ว: {birthDateInfo.day} {Object.keys(monthName)[birthDateInfo.month - 1]} {birthDateInfo.year} {""}
                        (พ.ศ. {birthDateInfo.year + 543}) -
                        <strong> อายุ {birthDateInfo.age} ปี</strong>
                    </>
                    ) : "ระบบคำนวณอายุให้จากวันเกิด"
                }
            </p>
            <p className="profile-settings-form-weight-title">
                น้ำหนัก (กก.)
            </p>
            <input 
                type="number" 
                name="weight_kg"
                value={userProfileForm.weight_kg}
                onChange={handleProfileChange}
                className={
                    `profile-settings-form-weight-input
                    ${createProfileErrors.weight_kg ? "error" : ""}
                `}
            />
            {
                createProfileErrors.weight_kg && (
                    <p className="profile-settings-form-weight-error">
                        ! กรุณาระบุน้ำหนัก
                    </p>
                )
            }
            <p className="profile-settings-form-height-title">
                ส่วนสูง (ซม.)
            </p>
            <input 
                type="number" 
                name="height_cm"
                value={userProfileForm.height_cm}
                onChange={handleProfileChange}
                className={
                    `profile-settings-form-height-input
                    ${createProfileErrors.height_cm ? "error" : ""}
                `}
            />
            {
                createProfileErrors.height_cm && (
                    <p className="profile-settings-form-height-error">
                        ! กรุณาระบุส่วนสูง
                    </p>
                )
            }
            <p className="profile-settings-form-activity-level-title">
                ระดับกิจกรรมเริ่มต้น
            </p>
            <select 
                name="default_activity"
                value={userProfileForm.default_activity}
                onChange={handleProfileChange}
                className={
                    `profile-settings-form-activity-level-selection
                    ${createProfileErrors.default_activity ? "error" : ""}
                `}
            >
                <option value="">เลือกระดับกิจกรรม</option>
                <option value="sedentary">เนือยนิ่ง ไม่ค่อยออกกำลังกาย (x1.2)</option>
                <option value="light">เบา ออกกำลังกาย 1-3 วัน/สัปดาห์ (x1.375)</option>
                <option value="moderate">ปานกลาง ออกกำลังกาย 3-5 วัน/สัปดาห์ (x1.55)</option>
                <option value="active">หนัก ออกกำลังกาย 6-7 วัน/สัปดาห์ (x1.725)</option>
                <option value="very_active">หนักมาก ออกกำลังกายหนักมากหรือทำงานใช้แรงกาย (x1.9)</option>
            </select>
            <p className="profile-settings-form-activity-level-description">
                {
                    createProfileErrors.default_activity ? (
                        <span className="profile-settings-form-activity-level-selection-error">
                            ! กรุณาเลือกระดับกิจกรรม
                        </span>
                    ) : (
                        "ใช้เป็นค่าเริ่มต้มตอนบันทึกผล เปลี่ยนเป็นรายครั้งได้"
                    )
                }
            </p>
            <button 
                type="submit"
                className={`
                    profile-settings-save-profile-button 
                    ${isLoading ? 
                        "loading"
                        : isComplete ?
                            "complete"
                            : ""
                    }
                `}
            >
            {
                isLoading ? (
                    <>
                        <span className="profile-settings-spinner"></span>
                        กำลังบันทึก...
                    </>
                ) : (
                    isComplete ? (
                        <>
                            <span>✓</span>
                            บันทึกแล้ว
                        </>
                    ) : (
                        "บันทึกโปรไฟล์"
                    )
                )
            }
            </button>
        </form>
    )
}

export { ProfileForm };



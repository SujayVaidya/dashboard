import mongoose, { Schema, models, model } from 'mongoose'

export interface PreferencesDoc {
  showChecklist: boolean
  showMatchPill: boolean
  showWeatherPill: boolean
}

export interface UserSettingDoc {
  _id: mongoose.Types.ObjectId
  userId: string
  defaultsSeeded: boolean
  preferences: PreferencesDoc
}

const PreferencesSchema = new Schema<PreferencesDoc>(
  {
    showChecklist: { type: Boolean, default: true },
    showMatchPill: { type: Boolean, default: true },
    showWeatherPill: { type: Boolean, default: true },
  },
  { _id: false },
)

const UserSettingSchema = new Schema<UserSettingDoc>({
  userId: { type: String, required: true, unique: true, index: true },
  defaultsSeeded: { type: Boolean, default: false },
  preferences: { type: PreferencesSchema, default: () => ({}) },
})

export default models.UserSetting || model<UserSettingDoc>('UserSetting', UserSettingSchema)

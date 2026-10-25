import le_le from '~/config/filters/advanced/le_le/le_le.js'
import le_fa from '~/config/filters/advanced/le_ac/le_ac.js'
import sh_tr from '~/config/filters/advanced/sh_tr/sh_tr.js'
import sh_ps from '~/config/filters/advanced/sh_ps/sh_ps'
import sh_pm from '~/config/filters/advanced/sh_pm/sh_pm'
import le_ct from '~/config/filters/advanced/le_ct/le_ct'
import le_ma from '~/config/filters/advanced/le_ma/le_ma'
import le_sh from '~/config/filters/advanced/le_sh/le_sh'
import le_dc from '~/config/filters/advanced/le_dc/le_dc'
import le_id from '~/config/filters/advanced/le_id/le_id'
import le_br from '~/config/filters/advanced/le_br/le_br'
import le_iv from '~/config/filters/advanced/le_iv/le_iv'
import le_ba from '~/config/filters/advanced/le_ba/le_ba'
import le_lb from '~/config/filters/advanced/le_lb/le_lb'
import le_tx from '~/config/filters/advanced/le_tx/le_tx'
import le_mb from '~/config/filters/advanced/le_mb/le_mb'
import assets from '~/config/filters/advanced/assets/assets.js'

export default {
  "version": "1.0.0",
  "meta": {
    "title": "Advanced Filters",
    "i18nNamespace": "filters",
    "updatedAt": "2025-08-27"
  },
  "filters": [
    le_le,
    sh_tr,
    sh_ps,
    sh_pm,
    assets,
    le_fa,
    le_ct,
    le_ma,
    le_sh,
    le_dc,
    le_id,
    le_br,
    le_iv,
    le_ba,
    le_lb,
    le_mb,
    le_tx,
  ]
}

import arrow from "@/assets/images/largeScreen/Buttons/arrow_2.png"

const smallWeatherStationFn = (paramsObj) => {
  return `<div class="box_5 flex-row">
	<div class="section_1 flex-col">
	  <div class="text-wrapper_10 flex-col customHeader">
      <span class="text_24">{device_type}</span>
	  </div>
    <div class="image-text_1 flex-row justify-between">
      <img
      draggable="false"
        class="image_8"
        referrerpolicy="no-referrer"
          src=${arrow}
      />
      <span class="text-group_1">环境采集参数</span>
    </div>
		<div class=" smallWeatherStationTemplate contentBox thin-scrollbar">
		       ${createItems(paramsObj.threshold_list)}
	  </div>
	  <div class="image-text_1 flex-row justify-between">
      <img
      draggable="false"
        class="image_8"
        referrerpolicy="no-referrer"
        src=${arrow}
      />
      <span class="text-group_1">基本信息</span>
	  </div>
    <div class="text-wrapper">
      <span class="text_label">主体名称：</span>
      <span class="text_value">{owner_name}</span>
    </div>
    <div class="text-wrapper">
      <span class="text_label">负责人：</span>
      <span class="text_value">{manager_name}</span>
    </div>
    <div class="text-wrapper">
      <span class="text_label">联系电话：</span>
      <span class="text_value">{contact_phone}</span>
    </div>
    <div class="text-wrapper">
      <span class="text_label">单位地址：</span>
      <span class="text_value">{address}</span>
    </div>
	</div>
</div>`
}
export default smallWeatherStationFn;


// create table
const createItems= (list) => {
  let html = ``;
  list.forEach(obj => {
    html += ` <div class="itemBox">
		            <div class="name" title=${obj.name}>${obj.name}</div>
		            <div class="number">${obj.current_number}</div>
            </div>`
  })

  return html;
}

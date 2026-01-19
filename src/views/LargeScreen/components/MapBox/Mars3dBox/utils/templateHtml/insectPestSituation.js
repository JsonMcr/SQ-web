import arrow from "@/assets/images/largeScreen/Buttons/arrow_2.png"

const insectPestSituationTemplateFn = (paramsObj) => {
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
		<div class="insectPestSituationTemplate contentBox">
		         <img src=${paramsObj.insect_image_url[0]} alt="">
		         <div class="tableBox">${createTableFn(paramsObj.insect_list)}</div>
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
export default insectPestSituationTemplateFn;


// create table
const createTableFn = (list) => {

  let sum = 0;
  for (let i = 0; i < list.length; i++) {
    sum += Number(list[i].insect_count)
  }

  let html = `<div class="header"> <span>上报虫情总数</span> <span class="number">${sum}</span> </div>`;

  list.forEach(obj => {
    html += `<div class="row"> <span>${obj.insect_name}</span> <span>${obj.insect_count}</span> </div>`
  })

  return html;
}

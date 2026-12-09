const ChinesePaintingKnowledge = {
    required: true,
    image_folder: "images/vaiak/",

    part_a_instructions:
        `<h2>A 部分：艺术史知识——技法与题材</h2>
        <p>在第一部分中，您将回答关于艺术技法和题材的问题。</p>
        <p>每个问题都附有一张图片。请查看该图片，然后选择您认为正确的答案。</p>
        <p>每个问题均有四个不同的选项，其中只有一个是正确答案。</p>`,

    part_a_stimuli: {
        1: {
            filename: "part_b_image_1.jpg",
            prompt: "在这幅画中，两位人物该如何称呼：",
            choices: [
                { value: "A", text: "A. 伯牙、子期" },
                { value: "B", text: "B. 巢父、许由" },
                { value: "C", text: "C. 伯夷、叔齐" },
                { value: "D", text: "D. 寒山、拾得" }
            ]
        },
        2: {
            filename: "part_b_image_2.jpg",
            prompt: "这幅画所描绘的场景是什么：",
            choices: [
                { value: "A", text: "A. 兰亭修禊" },
                { value: "B", text: "B. 西园雅集" },
                { value: "C", text: "C. 香山九老" },
                { value: "D", text: "D. 竹林七贤" }
            ]
        },
        3: {
            filename: "part_b_image_3.jpg",
            prompt: "在艺术史中，这种绘画门类通常被称为：",
            choices: [
                { value: "A", text: "A. 白描" },
                { value: "B", text: "B. 界画" },
                { value: "C", text: "C. 界尺描" },
                { value: "D", text: "D. 山水画" }
            ]
        },
        4: {
            filename: "part_b_image_4.jpg",
            prompt: "在这幅画中，花朵主要采用哪一种画法：",
            choices: [
                { value: "A", text: "A. 没骨" },
                { value: "B", text: "B. 双钩填彩" },
                { value: "C", text: "C. 工笔重彩" },
                { value: "D", text: "D. 写意" }
            ]
        },
        5: {
            filename: "part_b_image_5.jpg",
            prompt: "在这幅画中，山石的主要皴法，通常称为：",
            choices: [
                { value: "A", text: "A. 披麻皴" },
                { value: "B", text: "B. 荷叶皴" },
                { value: "C", text: "C. 米点皴" },
                { value: "D", text: "D. 斧劈皴" }
            ]
        },
        6: {
            filename: "part_b_image_6.jpg",
            prompt: "在这幅画中，葡萄可以被解读为：",
            choices: [
                { value: "A", text: "A. 夫妻和睦、白头偕老" },
                { value: "B", text: "B. 多子多福、家族兴旺" },
                { value: "C", text: "C. 健康长寿、颐养天年" },
                { value: "D", text: "D. 富贵荣华、仕途通达" }
            ]
        }
    },

    part_b_instructions:
        `<h2>B 部分：艺术品识别</h2>
        <p>在第二部分，请针对每张图片指出您是否熟悉所描绘的艺术品。</p>
        <p>然后请指出该艺术品的艺术家或作品名称，以及该作品主要与哪种风格相关联。</p>
        <p>如果您不知道答案，请将该答案留空。</p>
        <p>对于以下10件艺术品中的每一件，请回答以下三个问题：</p>`,

    part_b_stimuli: {
        1: { filename: "part_c_image_1.jpg" },
        2: { filename: "part_c_image_2.jpg" },
        3: { filename: "part_c_image_3.jpg" },
        4: { filename: "part_c_image_4.jpg" },
        5: { filename: "part_c_image_5.jpg" },
        6: { filename: "part_c_image_6.jpg" },
        7: { filename: "part_c_image_7.jpg" },
        8: { filename: "part_c_image_8.jpg" },
        9: { filename: "part_c_image_9.jpg" },
        10: { filename: "part_c_image_10.jpg" }
    },

    part_b_prompts: {
        familiarity: "您是否熟悉这件作品？",
        artist: "您知道这件作品的艺术家或作品名称吗？",
        style: "您知道这件作品的风格吗（包括画科、朝代等）？"
    },

    getSurveyBase: function() {
        return {
            locale: "zh-cn",
            showQuestionNumbers: false,
            showPrevButton: false,
            pageNextText: "继续",
            completeText: "完成",
            requiredErrorText: "此题为必答题。"
        };
    },

    getPartA: function() {
        const imageQuestions = [];
        for (let imageIndex = 1; imageIndex <= 6; imageIndex++) {
            const stimulus = this.part_a_stimuli[imageIndex];
            imageQuestions.push({
                type: "panel",
                name: `part_a_q${imageIndex}`,
                elements: [
                    {
                        type: "image",
                        name: `image_q${imageIndex}`,
                        imageLink: this.image_folder + stimulus.filename,
                        imageHeight: "500px",
                        imageWidth: "100%",
                        altText: `A${imageIndex} 图片`
                    },
                    {
                        type: "radiogroup",
                        name: `A${imageIndex}`,
                        title: `A${imageIndex}. ${stimulus.prompt}`,
                        choices: stimulus.choices,
                        colCount: 1,
                        isRequired: this.required,
                        requiredErrorText: "此题为必答题。"
                    }
                ]
            });
        }

        return {
            type: jsPsychSurvey,
            survey_json: {
                ...this.getSurveyBase(),
                pages: [
                    {
                        type: "panel",
                        name: "part-a-instruction-panel",
                        elements: {
                            type: "html",
                            name: "part_a_instructions",
                            html: this.part_a_instructions
                        }
                    },
                    ...imageQuestions
                ]
            },
            data: {
                test_part: "chinese-painting-part-a"
            }
        };
    },

    getPartB: function() {
        const imageQuestions = [];
        for (let imageIndex = 1; imageIndex <= 10; imageIndex++) {
            imageQuestions.push({
                type: "panel",
                name: `part_b_q${imageIndex}`,
                elements: [
                    {
                        type: "image",
                        name: `image_q${imageIndex}`,
                        imageLink: this.image_folder + this.part_b_stimuli[imageIndex].filename,
                        imageHeight: "500px",
                        imageWidth: "100%",
                        altText: `B${imageIndex} 图片`
                    },
                    {
                        type: "radiogroup",
                        name: `B${imageIndex}_0`,
                        title: `B${imageIndex}a. ${this.part_b_prompts.familiarity}`,
                        isRequired: this.required,
                        requiredErrorText: "此题为必答题。",
                        colCount: 1,
                        choices: [
                            { value: 0, text: "否" },
                            { value: 1, text: "是" }
                        ]
                    },
                    {
                        type: "text",
                        name: `B${imageIndex}_1`,
                        title: `B${imageIndex}b. ${this.part_b_prompts.artist}`,
                        placeholder: "请填写"
                    },
                    {
                        type: "text",
                        name: `B${imageIndex}_2`,
                        title: `B${imageIndex}c. ${this.part_b_prompts.style}`,
                        placeholder: "请填写"
                    }
                ]
            });
        }

        return {
            type: jsPsychSurvey,
            survey_json: {
                ...this.getSurveyBase(),
                pages: [
                    {
                        type: "panel",
                        name: "part-b-instruction-panel",
                        elements: {
                            type: "html",
                            name: "part_b_instructions",
                            html: this.part_b_instructions
                        }
                    },
                    ...imageQuestions
                ]
            },
            data: {
                test_part: "chinese-painting-part-b"
            }
        };
    },

    getPreloadImages: function() {
        const images = [];
        for (const imageIndex in this.part_a_stimuli) {
            images.push(this.image_folder + this.part_a_stimuli[imageIndex].filename);
        }
        for (const imageIndex in this.part_b_stimuli) {
            images.push(this.image_folder + this.part_b_stimuli[imageIndex].filename);
        }
        return images;
    },

    getTrials: function() {
        return [this.getPartA(), this.getPartB()];
    }
};
